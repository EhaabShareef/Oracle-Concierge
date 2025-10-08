# OPERA.APP_MODULE_DEPENDENCIES

## Columns
- `MODULE_ID` (NUMBER) **NOT NULL** – Internal module id
- `R_MODULE_ID` (NUMBER) **NOT NULL** – Group module id
- `R_TYPE` (VARCHAR2) **NOT NULL** – Report type
- `CALL_PARAMETERS` (VARCHAR2) – Name of the parameters used
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.APP_MODULE_DEPENDENCIES.MODULE_ID **constraint** OPERA.APP$_MODULES.MODULE_ID (confidence 0.9)
- OPERA.APP_MODULE_DEPENDENCIES.R_MODULE_ID **constraint** OPERA.APP$_MODULES.MODULE_ID (confidence 0.9)