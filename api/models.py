from sqlalchemy import Column, Integer, String, Boolean, Date, ForeignKey
from database import Base

class Client(Base):
    __tablename__ = "clients"
    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String, unique=True, index=True)
    parent = Column(Boolean, default=False)
    remark = Column(String, nullable=True)
    phone = Column(String, nullable=True)

class Child(Base):
    __tablename__ = "children"
    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String)
    Sex = Column(Boolean)
    birth_date = Column(Date)
    allergy = Column(String, default="none")
    special_need = Column(String, default="none")
    diet = Column(String, default="none")
    main_lang = Column(String, default="fr")

class Stay(Base):
    __tablename__ = "stays"
    id = Column(Integer, primary_key=True, index=True)
    reservation = Column(Boolean, default=False)
    club = Column(String)  # "mini" | "kidz" | "rush"
    remark = Column(String, nullable=True)
    child_id = Column(Integer, ForeignKey("children.id"))
    client_id = Column(Integer, ForeignKey("clients.id"))

class Room(Base):
    __tablename__ = "rooms"
    id = Column(Integer, primary_key=True, index=True)
    room_number = Column(String, nullable=True)
    arrived_date = Column(Date)
    departure_date = Column(Date)
    stay_id = Column(Integer, ForeignKey("stays.id"))
