# OPERA.YM_NAME_ADJUSTMENTS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `NAME_ID` (NUMBER) **NOT NULL** – Profile for which the Adjusment code is set.
- `ADJUSTMENT_CODE` (VARCHAR2) **NOT NULL** – Adjustment code.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `ADJUSTMENT_AMOUNT` (NUMBER) – Amount Related to this Adjustment Code.  If the Amount is null, then the Amount stored in YM_Adjustment_Codes Table for this adjustment Code is applicable for this profile. If there is any difference  between this amount and the amount in YM_Adjustment_Co

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.YM_NAME_ADJUSTMENTS.RESORT **constraint** OPERA.YM_ADJUSTMENT_CODES.RESORT (confidence 0.9)
- OPERA.YM_NAME_ADJUSTMENTS.NAME_ID **constraint** OPERA.NAME.NAME_ID (confidence 0.9)
- OPERA.YM_NAME_ADJUSTMENTS.ADJUSTMENT_CODE **constraint** OPERA.YM_ADJUSTMENT_CODES.ADJUSTMENT_CODE (confidence 0.9)