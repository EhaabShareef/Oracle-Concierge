# OPERA.PROMO_SPECIAL_SERVICES

## Columns
- `PROMO_SEQ_ID` (NUMBER) **NOT NULL** – Internal sequence id
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `SPECIAL_REQUEST_CODE` (VARCHAR2) **NOT NULL** – Code Identifying the special service
- `BEGIN_DATE` (DATE) – First date the special service applies to the promotion
- `END_DATE` (DATE) – Last date the special service applies to the promotion
- `FREQUENCY` (VARCHAR2) – Code Identifying the guest will receive the special service
- `SERVICE_DESC` (VARCHAR2) – Description of the special service

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.PROMO_SPECIAL_SERVICES.PROMO_SEQ_ID **constraint** OPERA.PROMOTIONS.PROMO_SEQ_ID (confidence 0.9)