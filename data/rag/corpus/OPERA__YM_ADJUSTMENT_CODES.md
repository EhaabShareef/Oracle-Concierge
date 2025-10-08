# OPERA.YM_ADJUSTMENT_CODES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ADJUSTMENT_CODE` (VARCHAR2) **NOT NULL** – Yield Managment code
- `DESCRIPTION` (VARCHAR2) – Description of the yield managment code
- `ADJUSTMENT_TYPE` (VARCHAR2) **NOT NULL** – Adjustment type for the adjustment code
- `ADJUSTMENT_AMOUNT` (NUMBER) – Adjustment amount for the adjustment code
- `CURRENCY_CODE` (VARCHAR2) **NOT NULL** – Currency of the adjustment code
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `FLAT_OR_PERCENTAGE` (VARCHAR2) – Indicates the adjustment type: FLAT or PERCENTAGE

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.YM_NAME_ADJUSTMENTS.RESORT **constraint** OPERA.YM_ADJUSTMENT_CODES.RESORT (confidence 0.9)
- OPERA.YM_RATE_SET_ADJUSTMENTS.RESORT **constraint** OPERA.YM_ADJUSTMENT_CODES.RESORT (confidence 0.9)
- OPERA.YM_RATE_SET_ADJUSTMENTS.ADJUSTMENT_CODE **constraint** OPERA.YM_ADJUSTMENT_CODES.ADJUSTMENT_CODE (confidence 0.9)
- OPERA.YM_NAME_ADJUSTMENTS.ADJUSTMENT_CODE **constraint** OPERA.YM_ADJUSTMENT_CODES.ADJUSTMENT_CODE (confidence 0.9)