# OPERA.GDS_CONV_CONFIRM_CODES

## Columns
- `GDS_HOST` (VARCHAR2) **NOT NULL** – Valid GDS Host
- `GDS_CONFIRM_CODE` (VARCHAR2) **NOT NULL** – Guarantee type supported by GDS host
- `REQUIREMENT_CODE` (VARCHAR2) **NOT NULL** – Indicates CRS code needed to further document guarantee
- `BEGIN_DATE` (DATE) **NOT NULL** – Date when Guarantee code is available for the booking process
- `END_DATE` (DATE) – Date when Guarantee code is deactivated
- `UPDATE_DATE` (DATE) **NOT NULL**
- `UPDATE_USER` (NUMBER) **NOT NULL**
- `INSERT_DATE` (DATE) **NOT NULL**
- `INSERT_USER` (NUMBER) **NOT NULL**
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `GUID` (RAW) – Unique Row Identifier.
- `CONFIRM_CODE` (VARCHAR2) **NOT NULL** – Guarantee type supported by organization

## Synonyms
- opera (weight 4.789999999999991)