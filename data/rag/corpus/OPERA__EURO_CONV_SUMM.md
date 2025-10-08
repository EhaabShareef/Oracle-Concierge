# OPERA.EURO_CONV_SUMM

## Columns
- `TABLE_NAME` (VARCHAR2) **NOT NULL** – Name of the table.
- `MAX_RECORDS` (NUMBER) – Maximum number of records in the table.
- `PROCEDURE_NAME` (VARCHAR2) – Name of the procedure used to update the table.
- `JOB_NO` (NUMBER) – Job number, name that is used to submit to update the table.
- `STATUS` (VARCHAR2) – Status e.g. COMPLETED / FAILED.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EURO_CONV_SUMM_DETAILS.TABLE_NAME **constraint** OPERA.EURO_CONV_SUMM.TABLE_NAME (confidence 0.9)