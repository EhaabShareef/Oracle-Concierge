# OPERA.RESERVATION_PROMOTIONS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Internal reservation number
- `PROMO_CODE` (VARCHAR2) **NOT NULL** – Promotion code
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `BASED_ON_RULE` (VARCHAR2) – Resv. Auto Attach Rule Code that added this Promotion.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESERVATION_PROMOTIONS.RESORT **constraint** OPERA.RESERVATION_NAME.RESORT (confidence 0.9)
- OPERA.RESERVATION_PROMOTIONS.RESV_NAME_ID **constraint** OPERA.RESERVATION_NAME.RESV_NAME_ID (confidence 0.9)
- OPERA.RESERVATION_PROMOTIONS.RESORT **constraint** OPERA.PROMOTIONS.RESORT (confidence 0.9)
- OPERA.RESERVATION_PROMOTIONS.PROMO_CODE **constraint** OPERA.PROMOTIONS.PROMO_CODE (confidence 0.9)
- OPERA.RESERVATION_PROMOTIONS.CHAIN_CODE **constraint** OPERA.PROMOTIONS.CHAIN_CODE (confidence 0.9)
- OPERA.RESERVATION_PROMOTIONS.RESORT **constraint** OPERA.RESV_AUTO_ATTACH_RULES.RESORT (confidence 0.9)
- OPERA.RESERVATION_PROMOTIONS.BASED_ON_RULE **constraint** OPERA.RESV_AUTO_ATTACH_RULES.RULE_CODE (confidence 0.9)