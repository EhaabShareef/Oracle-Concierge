# OPERA.USER_MESSAGES

## Columns
- `APP_USER_ID` (NUMBER) **NOT NULL** – Link ID to application user table.
- `MESSAGE_EVENT` (VARCHAR2) **NOT NULL** – Event Type when message should be displayed.
- `MESSAGE_TEXT` (VARCHAR2) **NOT NULL** – Actual Message Text to be displayed.
- `INSERT_DATE` (DATE) **NOT NULL** – Date record was Created.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created the Message.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date record was Modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who modified the Message last time.
- `INACTIVE_DATE` (DATE) – Date when this record was inactivated.

## Synonyms
- opera (weight 4.789999999999991)