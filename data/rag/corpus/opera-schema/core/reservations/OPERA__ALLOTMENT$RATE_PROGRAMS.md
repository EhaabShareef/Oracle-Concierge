# OPERA.ALLOTMENT$RATE_PROGRAMS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `ALLOTMENT_HEADER_ID` (NUMBER) **NOT NULL** – Business Block ID.
- `ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – Room Category / Room Pool Code (S&C Room Type)
- `RATE_PROGRAM` (VARCHAR2) **NOT NULL** – Rate Program Code.
- `MAR_MARKET_CODE` (VARCHAR2) – Marsha Market Code.
- `MAR_MARKET_DESC` (VARCHAR2) – Marsha Market Code Description.
- `COMMISSIONABLE_YN` (VARCHAR2) – Indicates if this Rate Program is commissionable.
- `MOBILE_CHECKOUT_YN` (VARCHAR2) – Indicates if Mobile Checkout is allowed.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `ORDER_BY` (NUMBER) – Sequence assigned to the Rate Program.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `PRIMARY_YN` (VARCHAR2) – Specifies if this rate program is primary for the room pool. Each room pool can only have one primary rate program.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ALLOTMENT$RATE_PROGRAM_DETAILS.RESORT **constraint** OPERA.ALLOTMENT$RATE_PROGRAMS.RESORT (confidence 0.9)
- OPERA.ALLOTMENT$RATE_PROGRAM_DETAILS.ALLOTMENT_HEADER_ID **constraint** OPERA.ALLOTMENT$RATE_PROGRAMS.ALLOTMENT_HEADER_ID (confidence 0.9)
- OPERA.ALLOTMENT$RATE_PROGRAM_DETAILS.ROOM_CATEGORY **constraint** OPERA.ALLOTMENT$RATE_PROGRAMS.ROOM_CATEGORY (confidence 0.9)
- OPERA.ALLOTMENT$RATE_PROGRAM_DETAILS.RATE_PROGRAM **constraint** OPERA.ALLOTMENT$RATE_PROGRAMS.RATE_PROGRAM (confidence 0.9)