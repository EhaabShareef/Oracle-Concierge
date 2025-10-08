# OPERA.ROOM_CLASSES_TEMPLATE

## Columns
- `ROOM_CLASS` (VARCHAR2) **NOT NULL** – The room class which is valid at this property
- `ROOM_CLASS_RANK` (NUMBER) – Not used
- `SELL_SEQUENCE` (NUMBER) – Display sequence
- `DESCRIPTION` (VARCHAR2) – Description of the room class
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `UPDATE_DATE` (DATE) – The date the record was modified
- `CAN_DELETE_YN` (VARCHAR2) – Can the room class be deleted Y/N
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_USER` (NUMBER) – The user that modified the record

## Synonyms
- opera (weight 4.789999999999991)