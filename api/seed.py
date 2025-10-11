from datetime import date, datetime, timedelta
from sqlalchemy.orm import Session
from database import SessionLocal, engine, Base
from models import Client, Child, Stay, Room, Attendance

# Create tables if they don't exist
Base.metadata.create_all(bind=engine)


def seed_data():
    db: Session = SessionLocal()

    try:
        # Clear existing data (optional)
        db.query(Attendance).delete()
        db.query(Room).delete()
        db.query(Stay).delete()
        db.query(Child).delete()
        db.query(Client).delete()
        db.commit()

        # ========================
        # CLIENTS
        # ========================
        clients = [
            Client(full_name="John Doe", parent=True, remark="VIP Guest", phone="123-456-7890"),
            Client(full_name="Jane Smith", parent=True, remark="Returning guest", phone="098-765-4321"),
            Client(full_name="Amine Parent", parent=True, remark="Group reservation", phone="555-112-3344"),
            Client(full_name="Sofia Martinez", parent=True, remark="Prefers morning activities", phone="444-999-8888"),
            Client(full_name="David Brown", parent=True, remark="Allergic child", phone="777-222-1111"),
        ]
        db.add_all(clients)
        db.commit()

        # ========================
        # CHILDREN
        # ========================
        children = [
            Child(full_name="Junior Doe", sex="boy", birth_date=date(2018, 5, 20),
                  allergy="Peanuts", special_need="None", diet="Vegetarian", main_lang="en"),
            Child(full_name="Lily Smith", sex="girl", birth_date=date(2020, 10, 15),
                  allergy="None", special_need="None", diet="None", main_lang="fr"),
            Child(full_name="Tom Doe", sex="boy", birth_date=date(2019, 2, 10),
                  allergy="None", special_need="None", diet="None", main_lang="en"),
            Child(full_name="Baraa Child", sex="girl", birth_date=date(2022, 7, 12),
                  allergy="None", special_need="None", diet="None", main_lang="en"),
            Child(full_name="Adam Brown", sex="boy", birth_date=date(2017, 9, 3),
                  allergy="Gluten", special_need="Asthma", diet="Gluten-Free", main_lang="en"),
            Child(full_name="Sara Martinez", sex="girl", birth_date=date(2021, 1, 25),
                  allergy="None", special_need="None", diet="None", main_lang="es"),
        ]
        db.add_all(children)
        db.commit()

        # ========================
        # STAYS
        # ========================
        stays = [
            Stay(reservation=True, club="kidz", remark="First time", child_id=children[0].id, client_id=clients[0].id),
            Stay(reservation=False, club="mini", remark="Loves painting", child_id=children[1].id, client_id=clients[1].id),
            Stay(reservation=True, club="mini", remark="Shy but social", child_id=children[2].id, client_id=clients[0].id),
            Stay(reservation=True, club="rush", remark="Very active", child_id=children[3].id, client_id=clients[2].id),
            Stay(reservation=False, club="kidz", remark="Prefers indoor games", child_id=children[4].id, client_id=clients[4].id),
            Stay(reservation=True, club="mini", remark="Likes stories", child_id=children[5].id, client_id=clients[3].id),
        ]
        db.add_all(stays)
        db.commit()

        # ========================
        # ROOMS
        # ========================
        rooms = [
            Room(room_number="101", arrived_date=date(2025, 9, 28), departure_date=date(2025, 11, 5), stay_id=stays[0].id),
            Room(room_number="202", arrived_date=date(2025, 9, 30), departure_date=date(2025, 11, 2), stay_id=stays[1].id),
            Room(room_number="303", arrived_date=date(2025, 10, 1), departure_date=date(2025, 11, 4), stay_id=stays[2].id),
            Room(room_number="404", arrived_date=date(2025, 9, 29), departure_date=date(2025, 10, 6), stay_id=stays[3].id),
            Room(room_number="505", arrived_date=date(2025, 10, 2), departure_date=date(2025, 11, 9), stay_id=stays[4].id),
            Room(room_number="606", arrived_date=date(2025, 10, 3), departure_date=date(2025, 10, 10), stay_id=stays[5].id),
        ]
        db.add_all(rooms)
        db.commit()

        # ========================
        # ATTENDANCE
        # ========================
        now = datetime.utcnow()
        attendances = [
            Attendance(check_in=True, check_out=False, in_time=now - timedelta(hours=3),
                       stay_id=stays[0].id),
            Attendance(check_in=True, check_out=True, in_time=now - timedelta(days=1, hours=2),
                       out_time=now - timedelta(days=1), stay_id=stays[1].id),
            Attendance(check_in=True, check_out=False, in_time=now - timedelta(hours=1),
                       stay_id=stays[2].id),
            Attendance(check_in=False, check_out=False, stay_id=stays[3].id),
            Attendance(check_in=True, check_out=True, in_time=now - timedelta(days=2, hours=4),
                       out_time=now - timedelta(days=2, hours=1), stay_id=stays[4].id),
            Attendance(check_in=True, check_out=False, in_time=now - timedelta(minutes=45),
                       stay_id=stays[5].id),
        ]
        db.add_all(attendances)
        db.commit()

        print("✅ Big dummy data seeded successfully!")

    except Exception as e:
        db.rollback()
        print("❌ Error seeding data:", e)

    finally:
        db.close()


if __name__ == "__main__":
    seed_data()
