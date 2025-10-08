# OPERA.RESORT_HK_FLOORS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `HK_FLOOR` (VARCHAR2) **NOT NULL** – Floor.
- `BUILDING` (VARCHAR2) – Building Code.
- `ORDER_BY` (NUMBER) – Display sequence when auto task assignment is broken out by floor.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `DESCRIPTION` (VARCHAR2) – Housekeeping Floor Description.
- `TARGET_CREDITS` (NUMBER) – Target Credit for each task sheet created for this floor when auto task assignment is broken out by floor.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT_HK_FLOORS.RESORT **constraint** OPERA.BUILDING.RESORT (confidence 0.9)
- OPERA.RESORT_HK_FLOORS.BUILDING **constraint** OPERA.BUILDING.BUILDING (confidence 0.9)