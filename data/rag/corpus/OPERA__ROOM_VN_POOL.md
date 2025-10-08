# OPERA.ROOM_VN_POOL

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ROOM` (VARCHAR2) **NOT NULL** – This is the Room Number for the pool.
- `POOL#` (NUMBER) **NOT NULL** – The individual Virtual Pool Number.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ROOM_VN_POOL.RESORT **constraint** OPERA.VN_POOL.RESORT (confidence 0.9)
- OPERA.ROOM_VN_POOL.POOL# **constraint** OPERA.VN_POOL.POOL# (confidence 0.9)
- OPERA.ROOM_VN_POOL.RESORT **constraint** OPERA.ROOM.RESORT (confidence 0.9)
- OPERA.ROOM_VN_POOL.ROOM **constraint** OPERA.ROOM.ROOM (confidence 0.9)