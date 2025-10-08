# OPERA.RTA$_OVERRIDE_LOG

## Columns
- `RTA_OVERRIDE_SEQ` (NUMBER) **NOT NULL** – Unique ID for each log entry.
- `RTA_RESPONSE` (VARCHAR2) – Response displayed to the user.
- `ACTION_INSTANCE_ID` (NUMBER) – Reservation Action Instance ID.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Reservation Name ID.
- `LOG_DATE` (DATE) **NOT NULL** – The date when this override was recorded.
- `RESORT` (VARCHAR2) **NOT NULL** – The property code this record belong to.
- `APP_USER_ID` (NUMBER) **NOT NULL** – Application User ID that overwrote the response.

## Synonyms
- opera (weight 4.789999999999991)