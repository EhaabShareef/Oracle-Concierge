# OPERA.ROOM$RATES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ROOM` (VARCHAR2) **NOT NULL** – Room Code
- `RATECODE_ID` (NUMBER) **NOT NULL** – RateCode ID
- `RATE_CODE` (VARCHAR2) **NOT NULL** – Rate Code
- `RATE` (NUMBER) – Rental Rate
- `DEFAULT_YN` (VARCHAR2) – Default Ratecode ?
- `HOURLY_YN` (VARCHAR2) – Hourly Rate
- `REVENUE_TYPE` (VARCHAR2) **NOT NULL** – Revenue Type
- `MINIMUM_REVENUE_YN` (VARCHAR2) – Specifies that minimum revenue should be enforced for this rate code.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `RATE_TYPE` (VARCHAR2) – Identifies how Rate is sold, per Person, per Room, etc.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ROOM$RATES.RESORT **constraint** OPERA.ROOM.RESORT (confidence 0.9)
- OPERA.ROOM$RATES.ROOM **constraint** OPERA.ROOM.ROOM (confidence 0.9)
- OPERA.EVENT$RESERVATION.ROOM **constraint** OPERA.ROOM$RATES.ROOM (confidence 0.9)
- OPERA.EVENT$RESERVATION.RATECODE **constraint** OPERA.ROOM$RATES.RATE_CODE (confidence 0.9)
- OPERA.EVENT$RESERVATION.ROOM_RESORT **constraint** OPERA.ROOM$RATES.RESORT (confidence 0.9)
- OPERA.ROOM$RATES.RATECODE_ID **constraint** OPERA.GEM$TRANSLATION.CODE_ID (confidence 0.9)