# OPERA.GDS_ACCESS_CODES

## Columns
- `NAME_ID` (NUMBER) **NOT NULL** – Profile ID.
- `CHANNEL` (VARCHAR2) **NOT NULL** – Channel Code.
- `RATE_CODE` (VARCHAR2) – Rate Code from the table rate_header_negotiated.
- `ACCESS_CODE` (VARCHAR2) – Profile Channel Rate Code.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date when record was updated.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who updated the record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date when record was inserted.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who inserted the record.
- `INACTIVE_DATE` (DATE) – Indicates whether Access Code/Channel Rate is inactive.
- `REAL_ACCESS_CODE` (VARCHAR2) – Access Code.
- `RESORTS` (VARCHAR2) – Deprecated. Child table GDS_ACCESS_CODE_RESORTS will instead hold all properties to which to auto publish.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)