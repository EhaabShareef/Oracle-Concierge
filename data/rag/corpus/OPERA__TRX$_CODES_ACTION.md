# OPERA.TRX$_CODES_ACTION

## Columns
- `TERMINAL` (VARCHAR2) – Terminal Name.
- `MACHINE` (VARCHAR2) – Machine Name.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `TRX_ACTION_ID` (NUMBER) **NOT NULL** – ID to identify the action performed on the transaction code.
- `TRX_ACTION_DESC` (VARCHAR2) – Description of the action performed on the transaction code.
- `TRX_ACTION_EVENT` (VARCHAR2) **NOT NULL** – Action Event performed.
- `REASON_CODE` (VARCHAR2) – Reason Code if any corrections happen.
- `RESORT` (VARCHAR2) – Property code the record was created in.
- `CHAIN_CODE` (VARCHAR2) – Chain code.
- `IP_ADDRESS` (VARCHAR2) – IP Address of the client.

## Synonyms
- opera (weight 4.789999999999991)