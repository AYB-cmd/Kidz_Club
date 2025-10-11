from pydantic import BaseModel
from datetime import date, datetime
from typing import Optional

# ========================
# CLIENT SCHEMAS
# ========================
class ClientBase(BaseModel):
    full_name: str
    parent: Optional[bool] = False
    remark: Optional[str] = None
    phone: Optional[str] = None

class ClientCreate(ClientBase):
    pass

class ClientUpdate(BaseModel):
    full_name: Optional[str] = None
    parent: Optional[bool] = None
    remark: Optional[str] = None
    phone: Optional[str] = None

class Client(ClientBase):
    id: int
    class Config:
        orm_mode = True


# ========================
# CHILD SCHEMAS
# ========================
class ChildBase(BaseModel):
    full_name: str
    sex: str
    birth_date: date
    allergy: Optional[str] = None
    special_need: Optional[str] = None
    diet: Optional[str] = None
    main_lang: Optional[str] = None
    age: Optional[int] = None        # calculated field
    club: Optional[str] = None       # derived from Stay

class ChildCreate(ChildBase):
    pass

class ChildUpdate(BaseModel):
    full_name: Optional[str] = None
    sex: Optional[str] = None
    birth_date: Optional[date] = None
    allergy: Optional[str] = None
    special_need: Optional[str] = None
    diet: Optional[str] = None
    main_lang: Optional[str] = None
    age: Optional[int] = None
    club: Optional[str] = None

class Child(ChildBase):
    id: int
    class Config:
        orm_mode = True


# ========================
# STAY SCHEMAS
# ========================
class StayBase(BaseModel):
    reservation: Optional[bool] = False
    club: str
    remark: Optional[str] = None
    child_id: int
    client_id: int

class StayCreate(StayBase):
    pass

class StayUpdate(BaseModel):
    reservation: Optional[bool] = None
    club: Optional[str] = None
    remark: Optional[str] = None
    child_id: Optional[int] = None
    client_id: Optional[int] = None

class Stay(StayBase):
    id: int
    class Config:
        orm_mode = True


# ========================
# ROOM SCHEMAS
# ========================
class RoomBase(BaseModel):
    room_number: Optional[str] = None
    arrived_date: date
    departure_date: date
    stay_id: int

class RoomCreate(RoomBase):
    pass

class RoomUpdate(BaseModel):
    room_number: Optional[str] = None
    arrived_date: Optional[date] = None
    departure_date: Optional[date] = None
    stay_id: Optional[int] = None

class Room(RoomBase):
    id: int
    class Config:
        orm_mode = True


# ========================
# ATTENDANCE SCHEMAS
# ========================
class AttendanceBase(BaseModel):
    check_in: bool = False
    check_out: bool = False
    in_time: Optional[datetime] = None
    out_time: Optional[datetime] = None
    stay_id: int

class AttendanceCreate(AttendanceBase):
    pass

class AttendanceUpdate(BaseModel):
    check_in: Optional[bool] = None
    check_out: Optional[bool] = None
    in_time: Optional[datetime] = None
    out_time: Optional[datetime] = None
    stay_id: Optional[int] = None

class Attendance(AttendanceBase):
    id: int
    class Config:
        orm_mode = True
