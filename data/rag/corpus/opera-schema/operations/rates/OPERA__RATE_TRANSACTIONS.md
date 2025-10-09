# OPERA.RATE_TRANSACTIONS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `RATE_CODE` (VARCHAR2) **NOT NULL** – The rate code that defines this combination.
- `ENTITY_TYPE` (VARCHAR2) **NOT NULL** – Stores the Entity type, i.e. ROOM_TYPE or ROOM_CLASS.
- `TRX_CODE` (VARCHAR2) – The transaction code associated with this rate.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `ENTITY_VALUE` (VARCHAR2) **NOT NULL** – Stores the PK value to allow us to uniquely identify the Entity i.e. for ROOM_TYPE it contains the Room Category.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RATE_TRANSACTIONS.RESORT **constraint** OPERA.RATE_HEADER.RESORT (confidence 0.9)
- OPERA.RATE_TRANSACTIONS.RATE_CODE **constraint** OPERA.RATE_HEADER.RATE_CODE (confidence 0.9)