# OPERA.RESV_CONF_LETTER_EXTERNAL

## Columns
- `EXTERNAL_CONF_LETTER_ID` (NUMBER) **NOT NULL** – Primary key for this table.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `DESTINATION_ID` (NUMBER) – Links to NAME_PHONE.PHONE_ID as the delivery destination.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `DESTINATION_TYPE` (VARCHAR2) – Delivery Destination Type like: EMAIL, FAX, etc.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Internal reservation name ID.
- `DESTINATION_ROLE` (VARCHAR2) – Role to which this destination type belongs to.

## Synonyms
- opera (weight 4.789999999999991)