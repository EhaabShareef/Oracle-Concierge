# OPERA.POSTAL_CODES$

## Columns
- `STATE_CODE` (VARCHAR2) – State Code related to this Postal code.
- `DESCRIPTION` (VARCHAR2) – not in use.
- `REGION_CODE` (VARCHAR2) – not in use.
- `POSTAL_CODE_FROM` (VARCHAR2) – The Beginning Postal Code Range for this state.
- `POSTAL_CODE_TO` (VARCHAR2) – The ending Postal Code for the State.
- `INSERT_USER` (NUMBER) – The user that created the record
- `INSERT_DATE` (DATE) – The date the record was created
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `FISCAL_REGION_CODE` (VARCHAR2) – Fiscal region code
- `CITY` (VARCHAR2)
- `SCITY` (VARCHAR2) – Uppercase value of CITY column.
- `DISTRICT` (VARCHAR2) – District this city or postal code range belongs to.
- `SEQ` (NUMBER) **NOT NULL** – Unique sequence number.
- `TERRITORY_CODE` (VARCHAR2) – Territory code related to this Postal Code.
- `GUID` (RAW) – Unique Row Identifier.  Setting it to default
- `COUNTRY_CODE` (VARCHAR2) **NOT NULL** – Country associated with the postal code range.

## Synonyms
- opera (weight 4.789999999999991)