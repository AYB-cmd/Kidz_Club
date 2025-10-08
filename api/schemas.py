from pydantic import BaseModel
from datetime import date
from typing import Optional

class ClientBase(BaseModel):
    full_name: str
    parent: Optional[bool] = False
    remark: Optional[str] = None
    phone: Optional[str] = None

class ClientCreate(ClientBase):
    pass

class Client(ClientBase):
    id: int
    class Config:
        orm_mode = True

class ChildBase(BaseModel):
    id: int
    full_name: str
    sex: Optional[bool]
    birth_date: date
    allergy: Optional[str]
    special_need: Optional[str]
    diet: Optional[str]
    main_lang: Optional[str]
    age: Optional[int]       # calculated
    club: Optional[str]      # from Stay

    class Config:
        orm_mode = True

class ChildCreate(ChildBase):
    pass

class Child(ChildBase):
    id: int
    class Config:
        orm_mode = True

class StayBase(BaseModel):
    reservation: Optional[bool] = False
    club: str
    remark: Optional[str] = None
    child_id: int
    client_id: int

class StayCreate(StayBase):
    pass

class Stay(StayBase):
    id: int
    class Config:
        orm_mode = True

class RoomBase(BaseModel):
    room_number: Optional[str] = None
    arrived_date: date
    departure_date: date
    stay_id: int

class RoomCreate(RoomBase):
    pass

class Room(RoomBase):
    id: int
    class Config:
        orm_mode = True
