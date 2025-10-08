# OPERA.STAGE_STAY_REVENUES_DTL

> Revenue detail information for  the stay.

## Columns
- `STAGE_STAY_RECORD_ID` (NUMBER) **NOT NULL** – Sequence for Stay Record.
- `STAGE_STAY_REV_DTL_ID` (NUMBER) **NOT NULL** – Internal id seq for the record.
- `FOLIO_VIEW` (VARCHAR2) **NOT NULL** – Folio view information.
- `REVENUE_AMOUNT` (NUMBER) – Revenue Amount.
- `CHAIN_CODE` (VARCHAR2) – ASP chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.STAGE_STAY_REVENUES_DTL.STAGE_STAY_RECORD_ID **constraint** OPERA.STAGE_STAY_RECORDS.STAGE_STAY_RECORD_ID (confidence 0.9)