# seed.py
from datetime import date
from sqlalchemy.orm import Session
from database import SessionLocal, engine, Base
from models import Client, Child, Stay, Room

# Create tables if they don't exist
Base.metadata.create_all(bind=engine)

def seed_data():
    db: Session = SessionLocal()

    try:
        # Clear existing data (optional)
        db.query(Room).delete()
        db.query(Stay).delete()
        db.query(Child).delete()
        db.query(Client).delete()
        db.commit()

        # Clients
        client1 = Client(full_name="John Doe", parent=True, remark="VIP Guest", phone="123-456-7890")
        client2 = Client(full_name="Jane Smith", parent=True, remark="", phone="098-765-4321")
        client3 = Client(full_name="amine parent", parent=True, remark="VIP Guest", phone="123-456-7890")

        db.add_all([client1, client2,client3])
        db.commit()

        # Children
        child1 = Child(full_name="Junior Doe", Sex=True, birth_date=date(2018, 5, 20),
                       allergy="Peanuts", special_need="None", diet="Vegetarian", main_lang="en")
        child2 = Child(full_name="Lily Smith", Sex=False, birth_date=date(2020, 10, 15),
                       allergy="None", special_need="None", diet="None", main_lang="fr")
        child3 = Child(full_name="Tom Doe", Sex=True, birth_date=date(2022, 2, 10),
                       allergy="None", special_need="None", diet="None", main_lang="en")
        
        child4 = Child(full_name="baraa child", Sex=True, birth_date=date(2022, 2, 10),
                       allergy="None", special_need="None", diet="None", main_lang="en")

        db.add_all([child1, child2, child3,child4])
        db.commit()

        # Stays
        stay1 = Stay(reservation=True, club="kidz", remark="First time",
                     child_id=child1.id, client_id=client1.id)
        stay2 = Stay(reservation=False, club="mini", remark="",
                     child_id=child2.id, client_id=client2.id)
        stay3 = Stay(reservation=True, club="mini", remark="",
                     child_id=child3.id, client_id=client1.id)
        stay4 = Stay(reservation=True, club="rush", remark="",
                     child_id=child4.id, client_id=client3.id)

        db.add_all([stay1, stay2, stay3,stay4])
        db.commit()

        # Rooms
        room1 = Room(room_number="101", arrived_date=date(2025, 9, 28),
                     departure_date=date(2025, 10, 5), stay_id=stay1.id)
        room2 = Room(room_number="202", arrived_date=date(2025, 9, 30),
                     departure_date=date(2025, 10, 2), stay_id=stay3.id)
        room2 = Room(room_number="202", arrived_date=date(2025, 9, 30),
                     departure_date=date(2025, 10, 2), stay_id=stay3.id)
        room3 = Room(room_number="4004", arrived_date=date(2025, 9, 30),
                     departure_date=date(2025, 10, 2), stay_id=stay4.id)

        db.add_all([room1, room2,room3])
        db.commit()

        print("Dummy data seeded successfully!")

    except Exception as e:
        db.rollback()
        print("Error seeding data:", e)

    finally:
        db.close()

if __name__ == "__main__":
    seed_data()
