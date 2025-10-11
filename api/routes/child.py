from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import List, Optional

from database import get_db
import schemas
import child_api as child_api

router = APIRouter(prefix="/children", tags=["Children"])


# -------------------------------
# Special Queries
# -------------------------------
@router.get("/inhouse", response_model=List[schemas.Child])
def read_inhouse_children(db: Session = Depends(get_db)):
    return child_api.get_inhouse_children(db)



@router.get("/checkedin", response_model=List[schemas.Child])
def read_checkedin_children(db: Session = Depends(get_db)):
    return child_api.get_checkedin_children(db)


# -------------------------------
# CRUD Routes
# -------------------------------
@router.get("/", response_model=List[schemas.Child])
def read_children(search: Optional[str] = Query(None), db: Session = Depends(get_db)):
    return child_api.get_children(db, search)

@router.get("/{child_id}", response_model=schemas.Child)
def read_child(child_id: int, db: Session = Depends(get_db)):
    return child_api.get_child_by_id(db, child_id)

@router.post("/", response_model=schemas.Child)
def create_child_route(child: schemas.ChildCreate, db: Session = Depends(get_db)):
    return child_api.create_child(db, child)

@router.put("/{child_id}", response_model=schemas.Child)
def update_child_route(child_id: int, child: schemas.ChildUpdate, db: Session = Depends(get_db)):
    return child_api.update_child(db, child_id, child)

@router.delete("/{child_id}")
def delete_child_route(child_id: int, db: Session = Depends(get_db)):
    return child_api.delete_child(db, child_id)




# -------------------------------
# Check-in / Check-out
# -------------------------------
@router.post("/{child_id}/checkin", response_model=schemas.Child)
def check_in_child_route(child_id: int, db: Session = Depends(get_db)):
    return child_api.check_in_child(db, child_id)

@router.post("/{child_id}/checkout", response_model=schemas.Child)
def check_out_child_route(child_id: int, db: Session = Depends(get_db)):
    return child_api.check_out_child(db, child_id)
