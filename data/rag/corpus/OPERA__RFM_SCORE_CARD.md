# OPERA.RFM_SCORE_CARD

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.
- `RFM_CODE` (VARCHAR2) **NOT NULL** – Code to identify RFM record.
- `DETAIL_CODE` (VARCHAR2) **NOT NULL** – Code to identify record.
- `SCORE` (NUMBER) **NOT NULL** – Score to compute the RMF score.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `VALUE_REQUIRED` (NUMBER) **NOT NULL** – Value required to qualify for the score.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RFM_SCORE_CARD.CHAIN_CODE **constraint** OPERA.RFM_CODE_DETAILS.CHAIN_CODE (confidence 0.9)
- OPERA.RFM_SCORE_CARD.RFM_CODE **constraint** OPERA.RFM_CODE_DETAILS.RFM_CODE (confidence 0.9)
- OPERA.RFM_SCORE_CARD.DETAIL_CODE **constraint** OPERA.RFM_CODE_DETAILS.DETAIL_CODE (confidence 0.9)