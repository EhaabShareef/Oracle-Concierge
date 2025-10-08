# OPERA.REVENUE$TYPES$DETAILS

## Columns
- `REV_TYPE` (VARCHAR2) **NOT NULL** – Revenue Type.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `VAT` (NUMBER) – VAT % to calculate Net Catering Revenues.
- `CONTRIBUTE_MIN_REVENUE_YN` (VARCHAR2) – Indicates if this revenue type contributes to the revenue minimum.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.REVENUE$TYPES$DETAILS.REV_TYPE **constraint** OPERA.REVENUE$TYPES.REV_TYPE (confidence 0.9)
- OPERA.REVENUE$TYPES$DETAILS.CHAIN_CODE **constraint** OPERA.REVENUE$TYPES.CHAIN_CODE (confidence 0.9)