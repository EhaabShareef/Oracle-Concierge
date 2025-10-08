# OPERA.RESORT_DAY_LABEL

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `RESORT_DATE` (DATE) **NOT NULL** – Date the day type applies
- `LABEL` (VARCHAR2) **NOT NULL** – Label for the day type
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT_DAY_LABEL.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)