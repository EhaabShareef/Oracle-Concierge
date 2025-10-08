# OPERA.DATABASE_RESORTS

## Columns
- `DATABASE_ID` (VARCHAR2) **NOT NULL** – Internal database id.
- `RESORT` (VARCHAR2) **NOT NULL** – Property that belongs to the database.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.DATABASE_RESORTS.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)
- OPERA.DATABASE_RESORTS.DATABASE_ID **constraint** OPERA.DATABASES.DATABASE_ID (confidence 0.9)