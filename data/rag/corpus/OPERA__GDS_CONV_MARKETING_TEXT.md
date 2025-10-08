# OPERA.GDS_CONV_MARKETING_TEXT

## Columns
- `MARKETING_TEXT_TYPE_TWO` (VARCHAR2) – User definable to describe rates per property
- `MARKETING_TEXT_TYPE_THREE` (VARCHAR2) – User definable to describe rates per property
- `MARKETING_TEXT` (VARCHAR2) – Free form text unique that encompasses Text Type fields
- `END_DATE` (DATE) – Date when Marketing code is deactivated
- `INSERT_USER` (NUMBER) **NOT NULL**
- `INSERT_DATE` (DATE) **NOT NULL**
- `UPDATE_DATE` (DATE) **NOT NULL**
- `UPDATE_USER` (NUMBER) **NOT NULL**
- `ACTIVATE_YN` (VARCHAR2)
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `GDS_HOST` (VARCHAR2) **NOT NULL** – Valid GDS Host
- `BEGIN_DATE` (DATE) **NOT NULL** – Date when Marketing code is available for the booking process
- `RESORT_CHAIN` (VARCHAR2) **NOT NULL** – Propety that marketing text applies to
- `MARKETING_TEXT_TYPE_ONE` (VARCHAR2) **NOT NULL** – Provided by MF as part of SID

## Synonyms
- opera (weight 4.789999999999991)