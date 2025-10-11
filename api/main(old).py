from fastapi import FastAPI, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Optional
from datetime import date

from database import SessionLocal, engine
import models, schemas

# Create tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Kids Club API")

# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# ---------------- Clients ----------------
@app.get("/clients", response_model=List[schemas.Client])
def get_clients(search: Optional[str] = None, db: Session = Depends(get_db)):
    query = db.query(models.Client)
    if search:
        query = query.filter(models.Client.full_name.ilike(f"%{search}%"))
    return query.all()

@app.post("/clients", response_model=schemas.Client)
def add_client(client: schemas.ClientCreate, db: Session = Depends(get_db)):
    db_client = db.query(models.Client).filter(models.Client.full_name == client.full_name).first()
    if db_client:
        raise HTTPException(status_code=400, detail="Client already exists")
    new_client = models.Client(**client.dict())
    db.add(new_client)
    db.commit()
    db.refresh(new_client)
    return new_client

@app.put("/clients/{client_id}", response_model=schemas.Client)
def update_client(client_id: int, client: schemas.ClientCreate, db: Session = Depends(get_db)):
    db_client = db.query(models.Client).filter(models.Client.id == client_id).first()
    if not db_client:
        raise HTTPException(status_code=404, detail="Client not found")
    for key, value in client.dict().items():
        setattr(db_client, key, value)
    db.commit()
    db.refresh(db_client)
    return db_client

@app.delete("/clients/{client_id}")
def delete_client(client_id: int, db: Session = Depends(get_db)):
    db_client = db.query(models.Client).filter(models.Client.id == client_id).first()
    if not db_client:
        raise HTTPException(status_code=404, detail="Client not found")
    db.delete(db_client)
    db.commit()
    return {"detail": "Client deleted"}

# ---------------- Children ----------------
def calculate_age(birth_date: date) -> int:
    today = date.today()
    return today.year - birth_date.year - ((today.month, today.day) < (birth_date.month, birth_date.day))

@app.get("/children", response_model=List[schemas.ChildBase])
def get_children(search: Optional[str] = None, db: Session = Depends(get_db)):
    children = db.query(models.Child).all()
    stays = db.query(models.Stay).all()

    result = []
    for child in children:
        # Filter by search
        if search and search.lower() not in child.full_name.lower():
            continue

        # Find related stay
        stay = next((s for s in stays if s.child_id == child.id), None)
        club = stay.club if stay else None

        child_data = {
            "id": child.id,
            "full_name": child.full_name,
            "sex": child.Sex,
            "birth_date": child.birth_date,
            "allergy": child.allergy,
            "special_need": child.special_need,
            "diet": child.diet,
            "main_lang": child.main_lang,
            "age": calculate_age(child.birth_date),
            "club": club
        }

        result.append(child_data)

    return result

@app.get("/children/{child_id}")
def get_child(child_id: int, db: Session = Depends(get_db)):
    child = db.query(models.Child).filter(models.Child.id == child_id).first()
    if not child:
        raise HTTPException(status_code=404, detail="Child not found")

    stay = db.query(models.Stay).filter(models.Stay.child_id == child.id).first()
    room = db.query(models.Room).filter(models.Room.stay_id == stay.id).first() if stay else None
    parent = db.query(models.Client).filter(models.Client.id == stay.client_id).first() if stay else None

    return {
        "id": child.id,
        "full_name": child.full_name,
        "sex": child.Sex,
        "birth_date": child.birth_date,
        "allergy": child.allergy,
        "special_need": child.special_need,
        "diet": child.diet,
        "main_lang": child.main_lang,
        "age": calculate_age(child.birth_date),
        "club": stay.club if stay else None,
        "stay": {
            "room": room.room_number if room else None,
            "check_in": str(room.arrived_date) if room else None,
            "check_out": str(room.departure_date) if room else None,
        } if stay else None,
        "parent": {
            "name": parent.full_name if parent else None,
            "phone": parent.phone if parent else None,
        } if parent else None
    }

@app.post("/children", response_model=schemas.Child)
def add_child(child: schemas.ChildCreate, db: Session = Depends(get_db)):
    new_child = models.Child(**child.dict())
    db.add(new_child)
    db.commit()
    db.refresh(new_child)
    return new_child

@app.put("/children/{child_id}", response_model=schemas.Child)
def update_child(child_id: int, child: schemas.ChildCreate, db: Session = Depends(get_db)):
    db_child = db.query(models.Child).filter(models.Child.id == child_id).first()
    if not db_child:
        raise HTTPException(status_code=404, detail="Child not found")
    for key, value in child.dict().items():
        setattr(db_child, key, value)
    db.commit()
    db.refresh(db_child)
    return db_child

@app.delete("/children/{child_id}")
def delete_child(child_id: int, db: Session = Depends(get_db)):
    db_child = db.query(models.Child).filter(models.Child.id == child_id).first()
    if not db_child:
        raise HTTPException(status_code=404, detail="Child not found")
    db.delete(db_child)
    db.commit()
    return {"detail": "Child deleted"}

# ---------------- Stays ----------------
@app.get("/stays", response_model=List[schemas.Stay])
def get_stays(
    client_id: Optional[int] = None,
    child_id: Optional[int] = None,
    club: Optional[str] = None,
    db: Session = Depends(get_db)
):
    query = db.query(models.Stay)
    if client_id:
        query = query.filter(models.Stay.client_id == client_id)
    if child_id:
        query = query.filter(models.Stay.child_id == child_id)
    if club:
        query = query.filter(models.Stay.club == club)
    return query.all()

@app.post("/stays", response_model=schemas.Stay)
def add_stay(stay: schemas.StayCreate, db: Session = Depends(get_db)):
    new_stay = models.Stay(**stay.dict())
    db.add(new_stay)
    db.commit()
    db.refresh(new_stay)
    return new_stay

@app.put("/stays/{stay_id}", response_model=schemas.Stay)
def update_stay(stay_id: int, stay: schemas.StayCreate, db: Session = Depends(get_db)):
    db_stay = db.query(models.Stay).filter(models.Stay.id == stay_id).first()
    if not db_stay:
        raise HTTPException(status_code=404, detail="Stay not found")
    for key, value in stay.dict().items():
        setattr(db_stay, key, value)
    db.commit()
    db.refresh(db_stay)
    return db_stay

@app.delete("/stays/{stay_id}")
def delete_stay(stay_id: int, db: Session = Depends(get_db)):
    db_stay = db.query(models.Stay).filter(models.Stay.id == stay_id).first()
    if not db_stay:
        raise HTTPException(status_code=404, detail="Stay not found")
    db.delete(db_stay)
    db.commit()
    return {"detail": "Stay deleted"}

# ---------------- Rooms ----------------
@app.get("/rooms", response_model=List[schemas.Room])
def get_rooms(db: Session = Depends(get_db)):
    return db.query(models.Room).all()

@app.post("/rooms", response_model=schemas.Room)
def add_room(room: schemas.RoomCreate, db: Session = Depends(get_db)):
    new_room = models.Room(**room.dict())
    db.add(new_room)
    db.commit()
    db.refresh(new_room)
    return new_room

@app.put("/rooms/{room_id}", response_model=schemas.Room)
def update_room(room_id: int, room: schemas.RoomCreate, db: Session = Depends(get_db)):
    db_room = db.query(models.Room).filter(models.Room.id == room_id).first()
    if not db_room:
        raise HTTPException(status_code=404, detail="Room not found")
    for key, value in room.dict().items():
        setattr(db_room, key, value)
    db.commit()
    db.refresh(db_room)
    return db_room

@app.delete("/rooms/{room_id}")
def delete_room(room_id: int, db: Session = Depends(get_db)):
    db_room = db.query(models.Room).filter(models.Room.id == room_id).first()
    if not db_room:
        raise HTTPException(status_code=404, detail="Room not found")
    db.delete(db_room)
    db.commit()
    return {"detail": "Room deleted"}

# === CORS Configuration ===
origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    # You can add more origins here
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,      # <- This allows React frontend to access API
    allow_credentials=True,
    allow_methods=["*"],        # GET, POST, PUT, DELETE, etc.
    allow_headers=["*"],        # Accept any headers
)

