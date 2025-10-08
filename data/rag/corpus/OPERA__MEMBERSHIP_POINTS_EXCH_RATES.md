# OPERA.MEMBERSHIP_POINTS_EXCH_RATES

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP Chain code.
- `EXCHANGE_CODE` (VARCHAR2) **NOT NULL** – Part of unique code. Derive LOV from entity details.
- `BEGIN_DATE` (DATE) **NOT NULL** – Begin date. Part of unique code.
- `POINTS` (NUMBER) – Points required. Points to value ratio determine the exchange rate.
- `VALUE` (NUMBER) – Currency value. Points to value ratio determine the exchange rate.
- `INSERT_DATE` (DATE) – Insert date.
- `INSERT_USER` (NUMBER) – Insert user id.
- `UPDATE_DATE` (DATE) – Update date.
- `UPDATE_USER` (NUMBER) – Update user id.
- `END_DATE` (DATE) **NOT NULL** – End date.  No overlapping is allowed for the begin and end dates for a exchange code. Part of unique code.

## Synonyms
- opera (weight 4.789999999999991)