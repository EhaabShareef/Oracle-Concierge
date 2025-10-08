# OPERA.SV$_TRANSACTIONS

## Columns
- `IFC_CTRL_ID` (NUMBER) – Interface row id
- `RESV_NAME_ID` (NUMBER) – Guest reservation name id linked to the account
- `ACCOUNT_NUMBER` (VARCHAR2) – NOT IN USE
- `TRANS_NUMBER` (VARCHAR2) – Transaction Number that identifies a particular transaction
- `TRANSACTION_TYPE` (VARCHAR2) – Identifies the transaction type (Issue / Activate / Add / Cancel / Reload / Redeem)
- `TRANSACTION_DATE` (DATE) – Business date of the transaction
- `ACTIVE_YN` (VARCHAR2) – Transactions active/inactive
- `FIN_TRX_NO` (NUMBER) – Opera transaction number if the transaction resulted in a posting in Opera
- `AMOUNT` (NUMBER) – Transaction Amount
- `INSERT_DATE` (DATE) – System date of the transaction
- `INSERT_USER` (NUMBER) – User who performed this transaction
- `IFC_ACCOUNT_ID` (NUMBER) – Unique ID of the Account.
- `CHAIN_CODE` (VARCHAR2) – Chain Code.
- `RESORT` (VARCHAR2) – The property that the record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.SV$_TRANSACTIONS.IFC_ACCOUNT_ID **constraint** OPERA.IFC$_KEYS.IFC_ACCOUNT_ID (confidence 0.9)