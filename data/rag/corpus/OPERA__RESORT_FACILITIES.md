# OPERA.RESORT_FACILITIES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `FACILITY_CODE` (VARCHAR2) **NOT NULL** – Facility Code
- `DESCRIPTION` (VARCHAR2) – Facitity Code Description.
- `ORDER_BY` (NUMBER) – Display Sequence.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `INSERT_USER` (NUMBER) – The user that created the record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.CUSTOM_FACILITY_CODES_HEADER.RESORT **constraint** OPERA.RESORT_FACILITIES.RESORT (confidence 0.9)
- OPERA.CUSTOM_FACILITY_CODES_HEADER.FACILITY_CODE **constraint** OPERA.RESORT_FACILITIES.FACILITY_CODE (confidence 0.9)
- OPERA.RESORT_FACILITIES.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)