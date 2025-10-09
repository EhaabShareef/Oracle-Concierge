# OPERA.OVOS_OWNER_ROOMS

## Columns
- `SUITE_YN` (VARCHAR2) **NOT NULL** – Indicates Suite Room Type.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `BEGIN_DATE` (DATE) **NOT NULL** – Begin Date.
- `END_DATE` (DATE) **NOT NULL** – End Date.
- `ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – Internal code for the Room Type.
- `ROOM_CLASS` (VARCHAR2) **NOT NULL** – Room Class.
- `ROOM` (VARCHAR2) **NOT NULL** – Room Number.
- `CONTRACT_ID` (NUMBER) **NOT NULL** – Internal Contract ID.
- `OWNER_RENTAL` (VARCHAR2) **NOT NULL** – Indicates [O]wner only contract or [R]ental contract.

## Synonyms
- opera (weight 4.789999999999991)