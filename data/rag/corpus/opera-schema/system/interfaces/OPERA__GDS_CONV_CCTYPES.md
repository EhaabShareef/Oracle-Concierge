# OPERA.GDS_CONV_CCTYPES

## Columns
- `GDS_HOST` (VARCHAR2) **NOT NULL** – Valid GDS Host
- `CARD_TYPE` (VARCHAR2) **NOT NULL** – Credit Card type used by hotel
- `GDS_CARD_TYPE` (VARCHAR2) **NOT NULL** – Credit card type code used by the GDS host
- `BEGIN_DATE` (DATE) **NOT NULL** – Date when Credit Card code is available for the booking process
- `END_DATE` (DATE) – Date when Credit Card code is deactivated
- `UPDATE_DATE` (DATE) **NOT NULL**
- `UPDATE_USER` (NUMBER) **NOT NULL**
- `INSERT_DATE` (DATE) **NOT NULL**
- `INSERT_USER` (NUMBER) **NOT NULL**
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)