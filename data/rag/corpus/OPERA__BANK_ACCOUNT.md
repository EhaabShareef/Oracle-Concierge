# OPERA.BANK_ACCOUNT

## Columns
- `ACCOUNT_ID` (NUMBER) **NOT NULL** – Internal id
- `ACCOUNT_NO` (VARCHAR2) **NOT NULL** – Account number for the bank
- `BANK_CODE` (VARCHAR2) **NOT NULL** – Code for the bank account
- `BRANCH_CODE` (VARCHAR2) **NOT NULL** – Code for the bank accounts branch
- `ROUTING_NO` (VARCHAR2) **NOT NULL** – Routing number for the bank account
- `PAYMENT_METHOD` (VARCHAR2) – Payment format (check, eft)
- `CURRENT_CHECK_NO` (NUMBER) – Last check number used by commisison handling module for bank account selected
- `MAX_CHECK_NO` (NUMBER) – Internal
- `MIN_PROCESSING_AMT` (NUMBER) – Minimum amount required to produce a check through commission processing for the selected account.
- `CHECK_EDIT_YN` (VARCHAR2) – Check number allowed to be edited Y/N
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `CHECK_STUB_LINES` (NUMBER) – Number of lines to be printed on check stub
- `DEFAULT_YN` (VARCHAR2)
- `VALIDATE_IATA_YN` (CHAR) – Force validation of TA/Source IATA number during commision payment process.
- `LANGUAGE_CODE` (VARCHAR2) – Language Code for the record.
- `REPORT_1099_YN` (VARCHAR2) – Indicate that bank account use 1099 report
- `BANK_ACCT_TYPE` (VARCHAR2) – Flag to identify bank type  [O] OVOS user
- `POSITIVE_PAY_YN` (VARCHAR2) – Indicate that the bank account uses Positive Pay Export.
- `SOURCE_IMPORT_DIR` (VARCHAR2) – Source directory for importing commission information.
- `TARGET_IMPORT_DIR` (VARCHAR2) – Target directory where import files will be stored.
- `FORMAT` (VARCHAR2) – Type of format for EFT(WTP, HCC, etc.) or Check (checkprinter, customized report)
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.BANK_CURRENCY.ACCOUNT_ID **constraint** OPERA.BANK_ACCOUNT.ACCOUNT_ID (confidence 0.9)
- OPERA.BANK_CURRENCY.RESORT **constraint** OPERA.BANK_ACCOUNT.RESORT (confidence 0.9)