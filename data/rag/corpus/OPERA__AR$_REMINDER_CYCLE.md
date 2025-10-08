# OPERA.AR$_REMINDER_CYCLE

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `REMINDER_CODE` (NUMBER) **NOT NULL** – Internal number.
- `ACCOUNT_TYPE_ID` (NUMBER) – Internal number to identify the account type.
- `NO_OF_DAYS` (NUMBER) – Number of days before the system geneates the Reminder letter.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `LETTER_NAME` (VARCHAR2) – Name of the reminder letter.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `GLOBAL_ACCT_YN` (VARCHAR2) – Indicates whether the account type is Global Account Type. Value 'Y' indicates that it is Global.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.AR$_REMINDER_CYCLE.RESORT **constraint** OPERA.AR$_ACCOUNT_TYPES.RESORT (confidence 0.9)
- OPERA.AR$_REMINDER_CYCLE.ACCOUNT_TYPE_ID **constraint** OPERA.AR$_ACCOUNT_TYPES.ACCOUNT_TYPE_ID (confidence 0.9)