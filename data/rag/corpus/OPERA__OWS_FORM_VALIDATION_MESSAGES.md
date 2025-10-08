# OPERA.OWS_FORM_VALIDATION_MESSAGES

## Columns
- `MESSAGE_ID` (NUMBER) **NOT NULL** – ID of the message (unique identifier)
- `MESSAGE_TEXT` (VARCHAR2) **NOT NULL** – The text to be displayed on the screen
- `MESSAGE_DESC` (VARCHAR2) – Description of the message
- `VALIDATION_TYPE` (VARCHAR2) **NOT NULL** – Type of validation
- `LANGUAGE_CODE` (VARCHAR2) **NOT NULL** – Language code of the message text
- `INSERT_USER` (NUMBER) **NOT NULL** – User inserting the record
- `INSERT_DATE` (DATE) **NOT NULL** – Date when record is inserted
- `UPDATE_USER` (NUMBER) **NOT NULL** – Last updated user
- `UPDATE_DATE` (DATE) **NOT NULL** – Last updated date
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)