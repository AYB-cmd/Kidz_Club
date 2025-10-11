from sqlalchemy.orm import Session
from fastapi import HTTPException
from datetime import datetime
from typing import List, Optional
import models, schemas


def calculate_age(birth_date: datetime) -> int:
    today = datetime.today()
    return today.year - birth_date.year - ((today.month, today.day) < (birth_date.month, birth_date.day))

# -------------------------------
# CRUD Operations (unchanged)
# -------------------------------
def get_children(db: Session, search: Optional[str] = None) -> List[models.Child]:
    query = db.query(models.Child)
    
    if search:
        query = query.filter(models.Child.full_name.ilike(f"%{search}%"))

    children = query.all()
    
    # Populate age and club
    for child in children:
        # 1️⃣ Calculate age
        if child.birth_date:
            child.age = calculate_age(child.birth_date)
        else:
            child.age = None

        # 2️⃣ Get club from the latest stay (or active stay)
        latest_stay = (
            db.query(models.Stay)
            .filter(models.Stay.child_id == child.id)
            .order_by(models.Stay.id.desc())  # get latest stay by id
            .first()
        )
        child.club = latest_stay.club if latest_stay else None

    return children
# def get_children(db: Session, search: Optional[str] = None) -> List[models.Child]:
#     query = db.query(models.Child)
#     if search:
#         query = query.filter(models.Child.full_name.ilike(f"%{search}%"))
#     return query.all()

def get_child_by_id(db: Session, child_id: int) -> models.Child:
    child = db.query(models.Child).filter(models.Child.id == child_id).first()
    if not child:
        raise HTTPException(status_code=404, detail="Child not found")
    return child

def create_child(db: Session, child_data: schemas.ChildCreate) -> models.Child:
    new_child = models.Child(**child_data.dict())
    db.add(new_child)
    db.commit()
    db.refresh(new_child)
    return new_child

def update_child(db: Session, child_id: int, child_update: schemas.ChildUpdate) -> models.Child:
    child = db.query(models.Child).filter(models.Child.id == child_id).first()
    if not child:
        raise HTTPException(status_code=404, detail="Child not found")
    for key, value in child_update.dict(exclude_unset=True).items():
        setattr(child, key, value)
    db.commit()
    db.refresh(child)
    return child

def delete_child(db: Session, child_id: int) -> dict:
    child = db.query(models.Child).filter(models.Child.id == child_id).first()
    if not child:
        raise HTTPException(status_code=404, detail="Child not found")
    db.delete(child)
    db.commit()
    return {"message": "Child deleted successfully"}

# -------------------------------
# Special Queries
# -------------------------------

def get_inhouse_children(db: Session) -> List[models.Child]:
    today = datetime.today()
    # Join Child -> Stay -> Room and filter by departure_date
    return (
        db.query(models.Child)
        .join(models.Stay, models.Child.id == models.Stay.child_id)
        .join(models.Room, models.Stay.id == models.Room.stay_id)
        .filter(models.Room.departure_date >= today)
        .distinct()
        .all()
    )

def get_checkedin_children(db: Session) -> List[models.Child]:
    return (
        db.query(models.Child)
        .join(models.Stay, models.Child.id == models.Stay.child_id)
        .join(models.Attendance, models.Stay.id == models.Attendance.stay_id)
        .filter(models.Attendance.check_in == True)
        .filter(models.Attendance.check_out == False)  # optional: still checked in
        .all()
    )

# -------------------------------
# Check-in / Check-out using Attendance
# -------------------------------

def check_in_child(db: Session, child_id: int) -> models.Child:
    """
    Check in a child using their latest stay.
    Creates an Attendance record for the latest stay and updates child status.
    """
    # Get the child
    child = db.query(models.Child).filter(models.Child.id == child_id).first()
    if not child:
        raise HTTPException(status_code=404, detail="Child not found")

    # Get the latest stay for the child
    last_stay = (
        db.query(models.Stay)
        .filter(models.Stay.child_id == child_id)
        .order_by(models.Stay.id.desc())  # Assuming higher ID = later stay
        .first()
    )
    if not last_stay:
        raise HTTPException(status_code=404, detail="No stay found for this child")

    # Create new Attendance record for that stay
    new_attendance = models.Attendance(
        stay_id=last_stay.id,
        check_in=True,
        in_time=datetime.utcnow()
    )
    db.add(new_attendance)

    # Update child status
    child.status = "checked_in"

    db.commit()
    db.refresh(child)
    return child


def check_out_child(db: Session, child_id: int, stay_id: int) -> models.Child:
    """
    Check out a child: update the latest Attendance record.
    """
    child = db.query(models.Child).filter(models.Child.id == child_id).first()
    if not child:
        raise HTTPException(status_code=404, detail="Child not found")

    # Get latest Attendance for this stay
    attendance = (
        db.query(models.Attendance)
        .filter(models.Attendance.stay_id == stay_id)
        .order_by(models.Attendance.in_time.desc())
        .first()
    )
    if not attendance or attendance.check_out:
        raise HTTPException(status_code=400, detail="Child not checked in or already checked out")

    attendance.check_out = True
    attendance.out_time = datetime.utcnow()

    # Update child status
    child.status = "checked_out"

    db.commit()
    db.refresh(child)
    return child
