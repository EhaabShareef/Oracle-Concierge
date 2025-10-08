# OPERA.SC_CEILING

## Columns
- `CEILING_ID` (NUMBER) **NOT NULL** – Ceiling ID
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `CEILING_DATE` (DATE) **NOT NULL** – Sales Allowance Date
- `PMS_ROOMTYPE` (VARCHAR2) – PMS RoomType
- `QUANTITY` (NUMBER) – Number of Rooms allocated
- `RESTRICTED_YN` (VARCHAR2) – Restricted ?
- `PROTECTED_YN` (VARCHAR2) – Protected ?
- `CUTOFF_DATE` (DATE) **NOT NULL** – Cutoff Date
- `OVERBOOKED` (NUMBER) – Number of overbooked room
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `BOOKED` (NUMBER) – Number of booked rooms against Allowance

## Synonyms
- opera (weight 4.789999999999991)