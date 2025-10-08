# OPERA.STATUS$CODE

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `STATUS_CODE` (VARCHAR2) **NOT NULL** – Status code (PK along with resort)
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Description of the status
- `LANGUAGE_CODE` (VARCHAR2) – Language code
- `PP_STATUS_CODE` (NUMBER) – Priority of the status
- `USED_IN_APP` (VARCHAR2) – Used in Application like PMS, QMS, SC etc.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.REASONS.RESORT **constraint** OPERA.STATUS$CODE.RESORT (confidence 0.9)
- OPERA.REASONS.STATUS_CODE **constraint** OPERA.STATUS$CODE.STATUS_CODE (confidence 0.9)
- OPERA.WORK_ORDERS.RESORT **constraint** OPERA.STATUS$CODE.RESORT (confidence 0.9)
- OPERA.WORK_ORDERS.STATUS_CODE **constraint** OPERA.STATUS$CODE.STATUS_CODE (confidence 0.9)
- OPERA.TASKS.RESORT **constraint** OPERA.STATUS$CODE.RESORT (confidence 0.9)
- OPERA.TASKS.STATUS_AT_RESPONSE **constraint** OPERA.STATUS$CODE.STATUS_CODE (confidence 0.9)