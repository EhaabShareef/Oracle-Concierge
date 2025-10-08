# OPERA.SNAPSHOT$SETUP

## Columns
- `SNAPSHOT_ID` (NUMBER) **NOT NULL** – Snapshot ID
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `SNAPSHOT_DESCRIPTION` (VARCHAR2) – Snapshot Description
- `OVERRIDE_YN` (VARCHAR2) – Override Snapshots
- `ACTIVE_YN` (VARCHAR2) – Active YN
- `SNAPSHOT_TYPE` (VARCHAR2) **NOT NULL** – Snapshot Type
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.SNAPSHOT$SETUP.RESORT **constraint** OPERA.SNAPSHOT$TYPES.RESORT (confidence 0.9)
- OPERA.SNAPSHOT$SETUP.SNAPSHOT_TYPE **constraint** OPERA.SNAPSHOT$TYPES.SNAPSHOT_TYPE (confidence 0.9)