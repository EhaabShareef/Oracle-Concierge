# OPERA.CONFIGURATION_ACTION

## Columns
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** – Action Type.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `TERMINAL` (VARCHAR2) – Action initiated Terminal Name.
- `MACHINE` (VARCHAR2) – Action initiated Machine Name.
- `ACTION_DESCRIPTION` (VARCHAR2) – Action Description.
- `MODULE_TYPE` (VARCHAR2) – Internal module type for user log
- `RESORT` (VARCHAR2)
- `RATE_CODE` (VARCHAR2) – Rate Code for which user log created
- `CHAIN_CODE` (VARCHAR2) – Chain code.
- `PERMISSION_APP_USER_ID` (NUMBER) – The user ID to/from whom a permission was granted/revoked.
- `IP_ADDRESS` (VARCHAR2) – IP Address of the client.
- `ACTION_INSTANCE_ID` (NUMBER) **NOT NULL** – Internal Action ID number.
- `PARENT_ACTION_INSTANCE_ID` (NUMBER) – Stores the action_instance_id of the record that triggered the current record to be inserted.

## Synonyms
- opera (weight 4.789999999999991)