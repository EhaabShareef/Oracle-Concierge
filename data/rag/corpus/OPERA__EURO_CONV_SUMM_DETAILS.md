# OPERA.EURO_CONV_SUMM_DETAILS

## Columns
- `TABLE_NAME` (VARCHAR2) **NOT NULL** – Name of the table.
- `CONVERTED_RECORDS` (NUMBER) – Number of converted records.
- `FROM_SCOPE` (VARCHAR2) – From the scope. This varies from table to table. Some tables have the from scope as the date and some resv_name_id.
- `TO_SCOPE` (VARCHAR2) – From the scope. This varies from table to table. Some tables have the from scope as the date and some resv_name_id.
- `FROM_TIME` (DATE) – Start time of the update process for the table.
- `TO_TIME` (DATE) – End time of the update process for the table.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EURO_CONV_SUMM_DETAILS.TABLE_NAME **constraint** OPERA.EURO_CONV_SUMM.TABLE_NAME (confidence 0.9)