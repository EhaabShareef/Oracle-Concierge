# OPERA.OWS_UI_CONFIG

## Columns
- `ID` (NUMBER) **NOT NULL** – Unique Identifier of the record
- `CONFIGURATION_TYPE` (VARCHAR2) **NOT NULL** – Configuration parameter name
- `CONFIGURATION_VALUE` (VARCHAR2) **NOT NULL** – Configuration value parameter
- `RESORT_CODE` (VARCHAR2) **NOT NULL** – Resort for which configuration is set
- `CHANNEL_CODE` (VARCHAR2) **NOT NULL** – Channel for which information is stored
- `INSERT_USER` (NUMBER) **NOT NULL** – User who inserted the record
- `INSERT_DATE` (DATE) **NOT NULL** – Date when the record is inserted
- `UPDATE_USER` (NUMBER) **NOT NULL** – Last updated user
- `UPDATE_DATE` (DATE) **NOT NULL** – Last Updated date

## Synonyms
- opera (weight 4.789999999999991)