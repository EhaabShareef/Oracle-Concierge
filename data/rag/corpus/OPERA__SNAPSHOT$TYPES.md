# OPERA.SNAPSHOT$TYPES

## Columns
- `SNAPSHOT_TYPE` (VARCHAR2) **NOT NULL** – Snapshot Type
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `EDIT_YN` (VARCHAR2) – Editable ?
- `SNAPSHOT_ORIGIN` (VARCHAR2) – Roomblock Origina: Current, Original
- `ORDER_BY` (NUMBER) – Display Order
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.SNAPSHOT$SETUP.RESORT **constraint** OPERA.SNAPSHOT$TYPES.RESORT (confidence 0.9)
- OPERA.SNAPSHOT$SETUP.SNAPSHOT_TYPE **constraint** OPERA.SNAPSHOT$TYPES.SNAPSHOT_TYPE (confidence 0.9)