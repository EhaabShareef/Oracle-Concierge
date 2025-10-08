# OPERA.RESERVATION_EXTENSIONS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Internal reservation number
- `ROOM_NO` (VARCHAR2) **NOT NULL** – Room number for the extension number
- `EXTN_NUMBER` (VARCHAR2) **NOT NULL** – Extension number
- `EXTN_TYPE` (VARCHAR2) – Type of extension
- `INACTIVE_YN` (VARCHAR2) – If extension number is active
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `RESERVATION_EXTN_ID` (NUMBER) **NOT NULL** – Internal

## Synonyms
- opera (weight 4.789999999999991)