# OPERA.TRX_CLASS_RELATIONSHIPS

## Columns
- `ID` (NUMBER) **NOT NULL** – Sequence to identify the entry.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `TC_GROUP` (VARCHAR2) **NOT NULL** – Group.
- `TC_SUBGROUP` (VARCHAR2) **NOT NULL** – Subgroup.
- `TRX_CODE` (VARCHAR2) **NOT NULL** – Transaction Code.
- `TCL_CODE_GENERATOR` (VARCHAR2) – Identify if the taxes are generated on the Class.
- `TCR_TYPE` (VARCHAR2) **NOT NULL** – Flag to indicate the addon tax.
- `AMOUNT` (NUMBER) – Amount.
- `PERCENTAGE` (NUMBER) – Percentage.
- `UDF_FUNCTION` (VARCHAR2) – User defined function if any.
- `CALCULATION_SEQUENCE` (NUMBER) **NOT NULL** – Sequence in which the taxes should be applied.
- `AMOUNT_FROM_SCHEDULE_YN` (VARCHAR2) – Whether to take the taxes from Price Schedules.
- `CURRENCY` (VARCHAR2) – Currency.
- `RESULT_INCLUDED_IN_SUM_ARRAY` (CHAR) – Three characters representing S1, S2, S3. If any of these checked in the screen, it would be 1 else it would be 0 in the column population.
- `GENERATED_PRINTED_ON_FOLIO_YN` (VARCHAR2) – Whether to print on folio.
- `NAME_TAX_TYPE` (VARCHAR2) – Name tax type applicable.
- `UDF_INVERSE` (VARCHAR2) – Not used currently.
- `STOP_DAYS` (NUMBER) – Days after which the generates will not be posted for long standing guests.
- `ADJUSTMENT_TYPE` (VARCHAR2) – Operation in which the tax will be refunded to the guest e.g. At check out time or during Night audit. This pertains to ADVANCED GENERATES functionality.
- `USE_TAX_BRACKET_YN` (VARCHAR2) – Flag to indicate if tax brackets are used for this tax.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `ROUNDING_METHOD` (VARCHAR2) – Rounding method to be used when calculating a generate amount. Allowed values are UP, DOWN, NONE and NULL.
- `TC_SUBGROUP_GENERATOR` (VARCHAR2) – Identify if the taxes are generated on the Subgroup.
- `TRX_CODE_GENERATOR` (VARCHAR2) – Identify if the taxes are generated on the Transaction Code.
- `TC_GROUP_GENERATOR` (VARCHAR2) – Identify if the taxes are generated on the group.
- `PERCENTAGE_BASE_CODE` (NUMBER) – Indicates whether the tax is based on percentage.If yes, it would have a value 0 if based on BASE amount, 1 if on S1, 2 if based on S2, 3 if based on S3.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.TRX_CLASS_RELATIONSHIPS.RESORT **constraint** OPERA.TC$_GROUPS.RESORT (confidence 0.9)
- OPERA.TRX_CLASS_RELATIONSHIPS.TC_GROUP_GENERATOR **constraint** OPERA.TC$_GROUPS.TC_GROUP (confidence 0.9)
- OPERA.TRX_CLASS_RELATIONSHIPS.RESORT **constraint** OPERA.TRX$_CLASSES.RESORT (confidence 0.9)
- OPERA.TRX_CLASS_RELATIONSHIPS.TCL_CODE_GENERATOR **constraint** OPERA.TRX$_CLASSES.TCL_CODE (confidence 0.9)
- OPERA.TRX_CLASS_RELATIONSHIPS.RESORT **constraint** OPERA.TRX$_CODES.RESORT (confidence 0.9)
- OPERA.TRX_CLASS_RELATIONSHIPS.TRX_CODE **constraint** OPERA.TRX$_CODES.TRX_CODE (confidence 0.9)