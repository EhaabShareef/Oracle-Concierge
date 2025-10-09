# OPERA.PHONE_TYPES

## Columns
- `PHONE_TYPE` (VARCHAR2) **NOT NULL** – Profile telephone type code.
- `DESCRIPTION` (VARCHAR2) – Description of Phone Types.
- `PHONE_ROLE` (VARCHAR2) **NOT NULL** – Profile Phone Role  values.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `ORDER_BY` (NUMBER) – The display sequence of the Phone Types.
- `CAN_DELETE_YN` (VARCHAR2)
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `SMS_ALLOWED_YN` (VARCHAR2) – Indicate if SMS text messages can be send via this communication type.

## Synonyms
- opera (weight 4.789999999999991)