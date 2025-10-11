from sqlalchemy import Column, Integer, String, Boolean, Date, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
from database import Base


# ========================
# CLIENT MODEL
# ========================
class Client(Base):
    __tablename__ = "clients"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String, unique=True, index=True)
    parent = Column(Boolean, default=False)
    remark = Column(String, nullable=True)
    phone = Column(String, nullable=True)

    # Relationships
    stays = relationship("Stay", back_populates="client")


# ========================
# CHILD MODEL
# ========================
class Child(Base):
    __tablename__ = "children"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String)
    sex = Column(String) 
    birth_date = Column(Date)
    allergy = Column(String, default="none")
    special_need = Column(String, default="none")
    diet = Column(String, default="none")
    main_lang = Column(String, default="fr")

    # Relationships
    stays = relationship("Stay", back_populates="child")


# ========================
# STAY MODEL
# ========================
class Stay(Base):
    __tablename__ = "stays"

    id = Column(Integer, primary_key=True, index=True)
    reservation = Column(Boolean, default=False)
    club = Column(String)  # "mini" | "kidz" | "rush"
    remark = Column(String, nullable=True)
    child_id = Column(Integer, ForeignKey("children.id"))
    client_id = Column(Integer, ForeignKey("clients.id"))

    # Relationships
    child = relationship("Child", back_populates="stays")
    client = relationship("Client", back_populates="stays")
    rooms = relationship("Room", back_populates="stay")
    attendances = relationship("Attendance", back_populates="stay")


# ========================
# ROOM MODEL
# ========================
class Room(Base):
    __tablename__ = "rooms"

    id = Column(Integer, primary_key=True, index=True)
    room_number = Column(String, nullable=True)
    arrived_date = Column(Date)
    departure_date = Column(Date)
    stay_id = Column(Integer, ForeignKey("stays.id"))

    # Relationship
    stay = relationship("Stay", back_populates="rooms")


# ========================
# ATTENDANCE MODEL
# ========================
class Attendance(Base):
    __tablename__ = "attendances"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True, unique=True)
    check_in = Column(Boolean, default=False)
    check_out = Column(Boolean, default=False)
    in_time = Column(DateTime, default=datetime.utcnow)
    out_time = Column(DateTime, nullable=True)
    stay_id = Column(Integer, ForeignKey("stays.id"), nullable=False)  # ✅ fixed table name

    # Relationship
    stay = relationship("Stay", back_populates="attendances")
