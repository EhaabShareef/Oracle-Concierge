# OPERA.FISCAL_BE_MODULES

> This table will contain the list of business event modules and action types allowed for fiscal business events. Values in this table are based on the records in ACTION_TYPE table.

## Columns
- `MODULE` (VARCHAR2) **NOT NULL** – This is the module name for which the data has changed.
- `INSERT_USER` (NUMBER) **NOT NULL** – Stores the user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – Stores the date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – Stores the user who modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Stores the date the record was updated.
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** – This is the action type of the module.

## Synonyms
- opera (weight 4.789999999999991)