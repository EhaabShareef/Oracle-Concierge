# OPERA.MEMBERSHIP_TRX_DAILY_RATES

## Columns
- `DAILY_RATE_DATE` (DATE) **NOT NULL** – initial date that rate code was part of the reservation
- `RATE_CODE` (VARCHAR2) **NOT NULL** – rate code used in the reservation
- `NUMBER_DAYS` (NUMBER) – number days rate code was part of the reservation
- `LOCAL_RATE_AMOUNT` (NUMBER) – rate code amount in the property currency
- `CENTRAL_RATE_AMOUNT` (NUMBER) – central rate amount in the central currency
- `CURRENCY_CODE` (VARCHAR2) – property currency code
- `MARKET_CODE` (VARCHAR2) – market code linked to the rate code
- `MEMBERSHIP_TRX_LINK_ID` (NUMBER) **NOT NULL**
- `ROOM_NUMBER` (VARCHAR2) – Room number for the stay date.
- `SHARE_NIGHTS` (NUMBER) – Computed share nights.
- `RESORT` (VARCHAR2) – Property Code.
- `RESOURCE_ID` (VARCHAR2) – Resource that was used.
- `ROOM_LABEL` (VARCHAR2) – Room description.
- `PSEUDO_YN` (VARCHAR2) – Pseudo room flag.
- `CHAIN_CODE` (VARCHAR2) – ASP chain code.
- `BOOKED_ROOM_LABEL` (VARCHAR2) – Holds the category of room originally booked.

## Synonyms
- opera (weight 4.789999999999991)