from .models import Client, Child, Stay, Room
from datetime import date

clients = [
    Client(id=1, full_name="John Doe", parent=True, phone="123456789", remark="VIP"),
]

children = [
    Child(id=1, full_name="Emma Doe", birth_date=date(2018, 5, 21)),
]

stays = [
    Stay(id=1, reservation=True, club="mini", child_id=1, client_id=1, remark="Summer stay"),
]

rooms = [
    Room(id=1, room_number="101", arrived_date=date(2025, 10, 1), departure_date=date(2025, 10, 5), stay_id=1),
]
