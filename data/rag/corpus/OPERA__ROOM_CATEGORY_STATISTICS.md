# OPERA.ROOM_CATEGORY_STATISTICS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property code the record was created in.
- `BUSINESS_DATE` (DATE) **NOT NULL** – The Business Date for which the current record applies. Part of Primary Key.
- `ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – The Room Category to which the current record applies. Part of Primary Key.
- `ROOM_CLASS` (VARCHAR2) **NOT NULL** – The Room Class to which the current record applies.
- `EXISTING_ROOMS` (NUMBER) **NOT NULL** – Number of existing rooms in this room category on this day
- `OO_ROOMS` (NUMBER) – Number of out-of-order rooms in this room category on this day
- `OS_ROOMS` (NUMBER) – Number of out-of-service rooms in this room category on this day
- `EXISTING_BEDS` (NUMBER) – Number of existing beds in this room category on this day
- `OO_BEDS` (NUMBER) – Number of beds from out-of-order rooms in this room category on this day
- `OS_BEDS` (NUMBER) – Number of beds from out-of-service rooms in this room category on this day

## Synonyms
- opera (weight 4.789999999999991)