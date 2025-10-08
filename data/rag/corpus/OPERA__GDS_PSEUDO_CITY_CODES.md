# OPERA.GDS_PSEUDO_CITY_CODES

## Columns
- `NAME_ID` (NUMBER) **NOT NULL** – Profile ID.
- `GDS_HOST` (VARCHAR2) **NOT NULL** – Channel Code.
- `INSERT_USER` (NUMBER) – User who inserted the record.
- `INSERT_DATE` (DATE) – Date when record was inserted.
- `UPDATE_USER` (NUMBER) – User who updated the record.
- `UPDATE_DATE` (DATE) – Date when record was updated.
- `INACTIVE_DATE` (DATE) – Indicates whether Pseudo city code is inactive.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.
- `PSEUDO_CITY_CODE` (VARCHAR2) **NOT NULL** – Pseudo City Code.

## Synonyms
- opera (weight 4.789999999999991)