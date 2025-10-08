# OPERA.INT_CONVERSION_CODES

## Columns
- `CONVERSION_CODE` (VARCHAR2) **NOT NULL** – Name of the conversion code
- `DESCRIPTION` (VARCHAR2) – Detailed information about the conversion code
- `LABEL_CONVERSION_CODE` (VARCHAR2)
- `INTERFACE_ID` (VARCHAR2) **NOT NULL** – SID-INTERFACE if valid for all interfaces
- `LOV_QUERY` (VARCHAR2) – LOV for displaying possible values and for validation
- `MASTER_CODE` (VARCHAR2) – The code the current code depends on (e.g. master_code=country, code=state)
- `XMLTYPES` (VARCHAR2) – List of xml message types where the conversion applies.

## Synonyms
- opera (weight 4.789999999999991)