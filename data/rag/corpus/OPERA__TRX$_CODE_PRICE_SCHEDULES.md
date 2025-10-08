# OPERA.TRX$_CODE_PRICE_SCHEDULES

## Columns
- `AMOUNT` (NUMBER) – Amount
- `CURRENCY` (VARCHAR2) – Valid Currency.
- `TRX_CODE` (VARCHAR2) **NOT NULL** – Transaction Code.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `TC_GROUP` (VARCHAR2) **NOT NULL** – Group.
- `TC_SUBGROUP` (VARCHAR2) **NOT NULL** – Subgroup.
- `UDF_FUNCTION` (VARCHAR2) – User Defined Function, if mentioned.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `ROUNDING_METHOD` (VARCHAR2) – Rounding method to be used when calculating a generate amount. Allowed values are UP, DOWN, NONE and NULL.
- `PERCENTAGE` (NUMBER) – Percentage.
- `START_DATE` (DATE) **NOT NULL** – Start Date of the price.
- `NAME_TAX_TYPE` (VARCHAR2) **NOT NULL** – Name Tax Type, which if mentioned, the price details would be applicable to the mentioned name tax type.
- `PERCENTAGE_BASE_CODE` (NUMBER) – Indicates if the tax is based on a percentage. It would have a value of 0 if based on BASE amount, 1 if on S1, 2 if based on S2, 3 if based on S3.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.TRX$_CODE_PRICE_SCHEDULES.TRX_CODE **constraint** OPERA.TRX$_CODES.TRX_CODE (confidence 0.9)
- OPERA.TRX$_CODE_PRICE_SCHEDULES.RESORT **constraint** OPERA.TRX$_CODES.RESORT (confidence 0.9)