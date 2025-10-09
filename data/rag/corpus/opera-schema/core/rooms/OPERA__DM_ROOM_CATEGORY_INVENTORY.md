# OPERA.DM_ROOM_CATEGORY_INVENTORY

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property code this record belongs to.
- `BUSINESS_DATE` (DATE) **NOT NULL** – The Business Date of the Inventory.
- `ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – The Room Category ID of the Record.
- `PHYSICAL_ROOMS` (NUMBER) – The number of Physical Rooms per room Category.
- `ROOM_TYPE_OVERBOOK` (NUMBER) – Overbooking for the Room Type.
- `OUT_OF_ORDER` (NUMBER) – Out of Order Rooms for the Room Type.
- `ADULTS_IN_HOUSE` (NUMBER) – Number of Adults in House.
- `CHILDREN_IN_HOUSE` (NUMBER) – Children in House.
- `ARRIVAL_ROOMS` (NUMBER) – Arrival Rooms.
- `DEPARTURE_ROOMS` (NUMBER) – Departure Rooms.
- `DEFINITE_ROOMS` (NUMBER) – Definite Rooms.
- `DEFINITE_BLOCK_ROOMS` (NUMBER) – Definite Rooms for Block Reservations.
- `TENTATIVE_RESV_ROOMS` (NUMBER) – Tentative Rooms for Individual Reservations.
- `TENTATIVE_ROOMS` (NUMBER) – Tentative Rooms.
- `TENTATIVE_BLOCK_ROOMS` (NUMBER) – Tentative Rooms for Block Reservations.
- `DEFINITE_RESV_ROOMS` (NUMBER) – Definite Rooms for Individual Reservations.
- `GENERIC_YN` (VARCHAR2) – Flag which Indicates that this is a Generic Room type.

## Synonyms
- opera (weight 4.789999999999991)