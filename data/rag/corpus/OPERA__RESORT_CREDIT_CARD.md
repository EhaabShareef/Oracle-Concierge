# OPERA.RESORT_CREDIT_CARD

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `CARD_TYPE` (VARCHAR2) **NOT NULL** – The credit card type that is valid for this property
- `MINIMUM_CLOSING_PROBABILITY` (NUMBER) – Not used
- `MERCHANT_NUMBER` (VARCHAR2) – Merchant number for the credit card type
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT_CREDIT_CARD.RESORT **constraint** OPERA.CREDIT$_CARD.RESORT (confidence 0.9)
- OPERA.RESORT_CREDIT_CARD.CARD_TYPE **constraint** OPERA.CREDIT$_CARD.CARD_TYPE (confidence 0.9)
- OPERA.RESORT_CREDIT_CARD.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)