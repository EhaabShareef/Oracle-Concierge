# OPERA.RATE_SET_ERR

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `RATE_CODE` (VARCHAR2) **NOT NULL** – The rate code for which this record applies.
- `RATE_DATE` (DATE) **NOT NULL** – The date of the rate code.
- `ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – The room type of the record.
- `LOS` (NUMBER) **NOT NULL** – The length of stay for the rate code.
- `AMOUNT` (NUMBER) – The effective retail rate amount.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_DATE` (DATE) – The date the record was modified.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RATE_SET_ERR.RESORT **constraint** OPERA.RATE_HEADER.RESORT (confidence 0.9)
- OPERA.RATE_SET_ERR.RATE_CODE **constraint** OPERA.RATE_HEADER.RATE_CODE (confidence 0.9)