# OPERA.STAGE_STAY_DAILY_RATES

## Columns
- `STAGE_STAY_RECORD_ID` (NUMBER) **NOT NULL**
- `TRX_DATE` (DATE) **NOT NULL**
- `RATE_CODE` (VARCHAR2) **NOT NULL**
- `RATE_AMOUNT` (NUMBER)
- `MARKET_CODE` (VARCHAR2)
- `VALID_YN` (VARCHAR2)
- `NUMBER_DAYS` (NUMBER)
- `CURRENCY_CODE` (VARCHAR2)
- `ROOM_NUMBER` (VARCHAR2) – Room number for the stay date.
- `RESOURCE_ID` (VARCHAR2) – Resource that was used.
- `ROOM_LABEL` (VARCHAR2) – Resource that was used.
- `PSEUDO_YN` (VARCHAR2) – Pseudo room flag.
- `BOOKED_ROOM_LABEL` (VARCHAR2) – Holds the category of room originally booked.
- `CHAIN_CODE` (VARCHAR2) – ASP chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.STAGE_STAY_DAILY_RATES.STAGE_STAY_RECORD_ID **constraint** OPERA.STAGE_STAY_RECORDS.STAGE_STAY_RECORD_ID (confidence 0.9)