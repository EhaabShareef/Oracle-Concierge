# OPERA.MEMBERSHIP_PTS_SCH_DTL

## Columns
- `PTS_SCH_ID` (NUMBER) **NOT NULL** – internal id.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP Chain Code.
- `PTS_SCH_CODE` (VARCHAR2) **NOT NULL** – Schedule code.
- `BEGIN_DATE` (DATE) **NOT NULL** – Begin date of the points schedule.
- `END_DATE` (DATE) **NOT NULL** – End date of the points schedule.
- `FLAT_OR_PERCENTAGE` (VARCHAR2) **NOT NULL** – Indicates whether the anount is Flat or Percentage.
- `POINTS_VAR` (NUMBER) **NOT NULL** – Amount by which the points variation is to be done. It can be both +ve or -ve.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `INACTIVE_DATE` (DATE) – Inactive date.

## Synonyms
- opera (weight 4.789999999999991)