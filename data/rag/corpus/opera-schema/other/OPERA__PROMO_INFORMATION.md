# OPERA.PROMO_INFORMATION

> .

## Columns
- `PROMO_SEQ_ID` (NUMBER) **NOT NULL** – Internal sequence id
- `INFO_SEQ_NO` (NUMBER) **NOT NULL** – Sequential identifier for information text
- `INFO_TEXT` (VARCHAR2) – Text Description pertaining to the promotion
- `INFO_DESC` (VARCHAR2) **NOT NULL** – Description of the promotion
- `INFO_DESC_SEQ_NBR` (NUMBER) **NOT NULL** – Sequential identifier for information description
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.
- `INFO_TYPE` (VARCHAR2) **NOT NULL** – Indicates Type of information such as d - description, e-eligibility

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.PROMO_INFORMATION.PROMO_SEQ_ID **constraint** OPERA.PROMOTIONS.PROMO_SEQ_ID (confidence 0.9)