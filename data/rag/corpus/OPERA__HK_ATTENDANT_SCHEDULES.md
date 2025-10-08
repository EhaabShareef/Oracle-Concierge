# OPERA.HK_ATTENDANT_SCHEDULES

> Table to store the attendants’ schedule in Opera.

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `BUSINESS_DATE` (DATE) **NOT NULL** – The business date the attendant is assigned to.
- `EMP_ID` (VARCHAR2) **NOT NULL** – The employee ID of the attendant, can be a short name.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.HK_ATTENDANT_SCHEDULES.RESORT **constraint** OPERA.RESORT_HK_EMPLOYEES.RESORT (confidence 0.9)
- OPERA.HK_ATTENDANT_SCHEDULES.EMP_ID **constraint** OPERA.RESORT_HK_EMPLOYEES.EMP_ID (confidence 0.9)