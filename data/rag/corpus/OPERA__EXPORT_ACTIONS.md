# OPERA.EXPORT_ACTIONS

> This table is used to store the user activity performed on exports

## Columns
- `EXP_DATA_ID` (NUMBER) **NOT NULL** – ID of the parent record in EXP_DATA_HDR table.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code .
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** – The type of action performed.
- `ACTION_DESCRIPTION` (VARCHAR2) **NOT NULL** – The description of action performed.
- `IP_ADDRESS` (VARCHAR2) **NOT NULL** – The IP address from where the action was performed.
- `EXP_FILE_ID` (NUMBER) **NOT NULL** – ID of the parent record in EXP_FILE_HDR table.

## Synonyms
- opera (weight 4.789999999999991)