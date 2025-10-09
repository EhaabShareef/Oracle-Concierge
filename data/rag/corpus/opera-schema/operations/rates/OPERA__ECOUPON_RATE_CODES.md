# OPERA.ECOUPON_RATE_CODES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `ECOUPON_CODE` (VARCHAR2) **NOT NULL** – eCoupon Code.
- `RATE_CODE` (VARCHAR2) **NOT NULL** – Rate Code associated with the eCoupon.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ECOUPON_RATE_CODES.RESORT **constraint** OPERA.ECOUPON$_CODES.RESORT (confidence 0.9)
- OPERA.ECOUPON_RATE_CODES.ECOUPON_CODE **constraint** OPERA.ECOUPON$_CODES.ECOUPON_CODE (confidence 0.9)