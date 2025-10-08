# OPERA.EXTN_ROOM_SETUP

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `EXTN_NUMBER` (VARCHAR2) **NOT NULL** – Extension number
- `ROOM_NUMBER` (VARCHAR2) **NOT NULL** – Room Number
- `ASSIGNED_YN` (VARCHAR2) – Is the extension assigned
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `EXTN_TYPE` (VARCHAR2) – Type of the extension
- `MANDATORY_YN` (VARCHAR2) – Is the extension mandatory during check in

## Synonyms
- opera (weight 4.789999999999991)