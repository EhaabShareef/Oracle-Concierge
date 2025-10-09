# OPERA.RATE_ACTION

## Columns
- `ACTION_INSTANCE_ID` (NUMBER) **NOT NULL** – Internal action id
- `RATE_MODULE_ID` (VARCHAR2) **NOT NULL** – Internal rate module id
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** – Type of action
- `MACHINE` (VARCHAR2) – Workstation where action occurred
- `TERMINAL` (VARCHAR2) – Terminal id
- `ACTION_DESCRIPTION` (VARCHAR2) – Description of the action
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `RATE_CODE` (VARCHAR2) – Rate code
- `RATE_SET_ID` (NUMBER) – Internal rate set id
- `PRODUCT_ID` (VARCHAR2) – Internal id
- `SEASON_CODE` (VARCHAR2) – Season code
- `RATE_CLASS` (VARCHAR2) – Rate Class code
- `RATE_CATEGORY` (VARCHAR2) – Rate Category code
- `ROOM_CLASS` (VARCHAR2) – Room Class
- `ROOM_CATEGORY` (VARCHAR2) – Room type code
- `RESTRICTION_ID` (NUMBER) – Internal restriction id
- `YIELD_CATEGORY` (VARCHAR2) – Yield category
- `HURDLE_DATE` (DATE) – Date of the hurdle
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record

## Synonyms
- opera (weight 4.789999999999991)