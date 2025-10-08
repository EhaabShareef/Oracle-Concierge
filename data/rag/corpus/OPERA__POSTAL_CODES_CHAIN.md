# OPERA.POSTAL_CODES_CHAIN

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `SEQ` (NUMBER) **NOT NULL** – Unique sequence number.
- `COUNTRY_CODE` (VARCHAR2) **NOT NULL** – Country associated with the postal code range.
- `STATE_CODE` (VARCHAR2) – State Code related to this Postal code.
- `DESCRIPTION` (VARCHAR2) – Description of the state code.
- `FISCAL_REGION_CODE` (VARCHAR2) – Fiscal region code.
- `CITY` (VARCHAR2) – City name related to this postal code.
- `SCITY` (VARCHAR2) – Uppercase value of CITY column.
- `DISTRICT` (VARCHAR2) – District this city or postal code range belongs to.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `TERRITORY_CODE` (VARCHAR2) – Territory code related to this Postal Code.
- `POSTAL_CODE_FROM` (VARCHAR2) – The Beginning Postal Code Range for this state.
- `POSTAL_CODE_TO` (VARCHAR2) – The ending Postal Code for the State.
- `REGION_CODE` (VARCHAR2) – Region where this state belongs to.
- `DELETED_YN` (VARCHAR2) – Row deleted YN (if set to 'Y' then the row, joined by SEQ, from postal_codes will not be displayed).

## Synonyms
- opera (weight 4.789999999999991)