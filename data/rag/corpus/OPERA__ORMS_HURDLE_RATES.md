# OPERA.ORMS_HURDLE_RATES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property code.
- `YIELD_CATEGORY` (VARCHAR2) **NOT NULL** – Yield category.
- `HURDLE_DATE` (DATE) **NOT NULL** – Date when Hurdle is applicable.
- `LOS` (NUMBER) **NOT NULL** – Length of Stay for which hurdle is applicable. 0 means more than maximum length of stay.
- `HURDLE` (NUMBER) – Hurdle Amount.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `OVERRIDE_HURDLE` (NUMBER) – User overriden hurdle amount.
- `APPROVED_YN` (VARCHAR2) **NOT NULL** – Hurdle is already approved (transfered to opera) or not?
- `APPROVED_BY` (NUMBER) – User who approved the hurdle.
- `APPROVED_DATE` (DATE) – Date when hurdle was approved.
- `EXPIRY_DATE` (DATE) – Date/Time when overriden amount  will expire.
- `OVERRIDE_BY` (NUMBER) – User who overrode Hurdle.
- `OVERRIDE_DATE` (DATE) – Date when hurdle was overriden.
- `HURDLE_CEILING` (NUMBER) – Maximum calculated hurdle value for the given combination.
- `RULE_HURDLE` (NUMBER) – Rule Hurdle Amount
- `SCHEDULED_YN` (VARCHAR2) – Indicates if this Hurdle Record is scheduled to be run during the next  execution.
- `ALERT_ID` (NUMBER) – Alert Id of the Rule Alert valid for this Hurdle.
- `ALERT_KEY` (VARCHAR2) – Alert Key valid for this Record.
- `APPLIED_HURDLE` (NUMBER) – The Hurdle Amount applied to Opera.
- `PRICESLICE_ID` (NUMBER) – Stores the corresponding price slice id that was used for the hurdle calculation.
- `PRICE_CONFIG_HEADER_ID` (NUMBER) – If the hurdle was calculated using an advanced price configuration this column will store the corresponding header id.

## Synonyms
- opera (weight 4.789999999999991)