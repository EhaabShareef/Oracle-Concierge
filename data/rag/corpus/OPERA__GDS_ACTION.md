# OPERA.GDS_ACTION

## Columns
- `ACTION_ID` (NUMBER) **NOT NULL** – Internal Action ID number
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** – Action Type
- `ACTION_DESCRIPTION` (VARCHAR2) – Action Description
- `MODULE_TYPE` (VARCHAR2) **NOT NULL** – Internal module type for user log
- `MODULE_TYPE_KEY_VALUE` (VARCHAR2) – Value of code which identifies, alongwith GDS_HOST and RESORT, a record in the table being logged
- `GDS_HOST` (VARCHAR2) **NOT NULL** – Channel for which user log created
- `RESORT` (VARCHAR2) – Resort for which user log created
- `TERMINAL` (VARCHAR2) – Terminal on which the action is performed
- `MACHINE` (VARCHAR2) – Machine name on which the action is performed
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `IP_ADDRESS` (VARCHAR2) – IP Address of the client.
- `CHAIN_CODE` (VARCHAR2) – Chain code.

## Synonyms
- opera (weight 4.789999999999991)