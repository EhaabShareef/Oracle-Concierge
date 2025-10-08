# OPERA.BM_RESORTS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Link to resort table.
- `NAME_ID` (NUMBER) **NOT NULL** – Link to name_view (name table).

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.BM_RESORTS.NAME_ID **constraint** OPERA.BM_ACCOUNTS.NAME_ID (confidence 0.9)
- OPERA.BM_RESORTS.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)