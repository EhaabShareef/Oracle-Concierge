# OPERA.TLGO_CONFIG

## Columns
- `TYPE` (VARCHAR2) **NOT NULL** – Identifies Record Type: HOUSE_RULE, OTHER_REVENUE.
- `CODE` (VARCHAR2) **NOT NULL** – TLGO Rule / Revenue Code.
- `DESCRIPTION` (VARCHAR2) – TLGO Rule / Revenue Description.
- `NUMBER_YN` (VARCHAR2) – Identifies if this code entry should be numeric.
- `ORDER_BY` (NUMBER) – Display Sequence.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `INSERT_DATE` (DATE) – The date this record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `DETAIL_REQ_YN` (VARCHAR2) – Identifies if details are required for this code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ALLOTMENT_TLGO.TYPE **constraint** OPERA.TLGO_CONFIG.TYPE (confidence 0.9)
- OPERA.ALLOTMENT_TLGO.CODE **constraint** OPERA.TLGO_CONFIG.CODE (confidence 0.9)