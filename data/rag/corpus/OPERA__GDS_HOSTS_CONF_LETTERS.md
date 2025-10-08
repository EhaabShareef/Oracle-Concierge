# OPERA.GDS_HOSTS_CONF_LETTERS

> This table stores language specific confirmation letter setting for the channel .

## Columns
- `GDS_HOST` (VARCHAR2) **NOT NULL** – Channel Code
- `LANGUAGE_CODE` (VARCHAR2) **NOT NULL** – Language code.
- `INSERT_DATE` (DATE) – Inserted date.
- `UPDATE_USER` (NUMBER) – User updated the record.
- `UPDATE_DATE` (DATE) – Updated Date.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `CONFIRM_LETTER_NAME` (VARCHAR2) **NOT NULL** – Confirmation letter code.
- `INSERT_USER` (NUMBER) – User inserted the record.
- `LETTER_TYPE` (VARCHAR2) **NOT NULL** – Type of the record. CONF means confirmation letter, CANCEL means cancellation letter.
- `MODULE_ID` (NUMBER) – Report ID used to retreive parameter values when this confirmation letter is printed.  Used for BEO, CONTRACT and INQUIRY letter types.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GDS_HOSTS_CONF_LETTERS.MODULE_ID **constraint** OPERA.APP$_MODULES.MODULE_ID (confidence 0.9)