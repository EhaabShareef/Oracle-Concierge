# OPERA.CASH_REGISTER_CONFIG

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP Chain Code.
- `LAST_RECEIPT_NUMBER` (VARCHAR2) – Specifies the receipt number of the previous transaction.
- `LAST_SIGNATURE_VALUE` (VARCHAR2) – Signature value of the Cash Register of the previous transaction.
- `REGISTERED_YN` (VARCHAR2) – Indicates if this cash register is registered.
- `INSERT_USER` (NUMBER) – The user who created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `DEVICE_VALUE` (VARCHAR2) – Device Identifier or Device Number for attached fiscal device.
- `ACTIVE_YN` (VARCHAR2) – Specifies if the Cash Register ID is active or not.
- `DATE_ACTIVATED` (DATE) – Stores the date when the Cash Register ID was activated.
- `DATE_DEACTIVATED` (DATE) – Stores the date when the Cash Register ID was deactivated.
- `INACTIVE_DATE` (DATE) – Stores the date when the Cash Register ID was deactivated.
- `PARTNER_CODE` (VARCHAR2) – Fiscal Partner Code.
- `PRIMARY_YN` (VARCHAR2) – Denotes if this is the Primary Cash Register Terminal.
- `REGISTER_ADDRESS` (VARCHAR2) **NOT NULL** – The address which the Cash Register ID is associated with.
- `RUNNING_TOTAL` (NUMBER) – Running total of this Cash Register.
- `CASH_REGISTER_ID` (VARCHAR2) **NOT NULL** – The Cash Register ID assigned to OPERA workstations.
- `DEVICE_LABEL` (VARCHAR2) – The description of the device/terminal id where the Fiscal Device is attached.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.CASH_REGISTER_INVOICES.CASH_REGISTER_ID **constraint** OPERA.CASH_REGISTER_CONFIG.CASH_REGISTER_ID (confidence 0.9)
- OPERA.CASH_REGISTER_INVOICES.RESORT **constraint** OPERA.CASH_REGISTER_CONFIG.RESORT (confidence 0.9)