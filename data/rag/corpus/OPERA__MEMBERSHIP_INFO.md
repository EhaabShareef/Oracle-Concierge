# OPERA.MEMBERSHIP_INFO

## Columns
- `MEMBERSHIP_ID` (NUMBER) **NOT NULL** – Membership id for which the record belong.
- `COLUMN_NAME` (VARCHAR2) **NOT NULL** – Name of the column. This is send out as SID data.
- `COLUMN_VALUE` (VARCHAR2) – Value of the column stored.
- `INSERT_DATE` (DATE) **NOT NULL** – Date the record was inserted.
- `INSERT_USER` (NUMBER) **NOT NULL** – user who inserted the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date the record was last updated.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who last updated the record.
- `UPPER_VALUE` (VARCHAR2) – Upper value is stored for indexing.
- `RESORT` (VARCHAR2) – Property specific information.

## Synonyms
- opera (weight 4.789999999999991)