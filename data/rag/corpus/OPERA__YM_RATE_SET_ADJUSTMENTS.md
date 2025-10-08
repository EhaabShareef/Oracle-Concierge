# OPERA.YM_RATE_SET_ADJUSTMENTS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `RATE_SET_ID` (NUMBER) **NOT NULL** – Internal id
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `ADJUSTMENT_CODE` (VARCHAR2) **NOT NULL** – Adjustment code.
- `ADJUSTMENT_AMOUNT` (NUMBER) – Amount Related to this Adjustment Code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.YM_RATE_SET_ADJUSTMENTS.RESORT **constraint** OPERA.YM_ADJUSTMENT_CODES.RESORT (confidence 0.9)
- OPERA.YM_RATE_SET_ADJUSTMENTS.ADJUSTMENT_CODE **constraint** OPERA.YM_ADJUSTMENT_CODES.ADJUSTMENT_CODE (confidence 0.9)
- OPERA.YM_RATE_SET_ADJUSTMENTS.RATE_SET_ID **constraint** OPERA.RATE_SET.RATE_SET_ID (confidence 0.9)