# OPERA.RFM_CODE_DETAILS

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.
- `RFM_CODE` (VARCHAR2) **NOT NULL** – Code to identify RFM record.
- `DETAIL_CODE` (VARCHAR2) **NOT NULL** – Code to identify record.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `FORMULA_LABEL` (VARCHAR2) **NOT NULL** – User defined formula label.
- `REVENUE_GROUP` (VARCHAR2) – Revenue group in case formula is based on revenue.
- `BASED_ON` (VARCHAR2) **NOT NULL** – This computation is based on. Valid values are STAY_COUNT, STAY_REVENUE,PASSERBY_COUNT and PASSERBY_REVENUE.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RFM_CODE_DETAILS.CHAIN_CODE **constraint** OPERA.RFM_CODES.CHAIN_CODE (confidence 0.9)
- OPERA.RFM_CODE_DETAILS.RFM_CODE **constraint** OPERA.RFM_CODES.RFM_CODE (confidence 0.9)
- OPERA.RFM_SCORE_CARD.CHAIN_CODE **constraint** OPERA.RFM_CODE_DETAILS.CHAIN_CODE (confidence 0.9)
- OPERA.RFM_SCORE_CARD.RFM_CODE **constraint** OPERA.RFM_CODE_DETAILS.RFM_CODE (confidence 0.9)
- OPERA.RFM_SCORE_CARD.DETAIL_CODE **constraint** OPERA.RFM_CODE_DETAILS.DETAIL_CODE (confidence 0.9)