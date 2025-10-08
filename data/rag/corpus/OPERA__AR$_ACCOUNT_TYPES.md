# OPERA.AR$_ACCOUNT_TYPES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `ACCOUNT_TYPE_ID` (NUMBER) **NOT NULL** – Internal number.
- `ACCOUNT_TYPE` (VARCHAR2) **NOT NULL** – Type of the account e.g COMPANY.
- `TYPE_DESC` (VARCHAR2) **NOT NULL** – Description.
- `CREDIT_LIMIT` (NUMBER) – The maximum  limit on the Account which is of this type.
- `STATEMENT_NAME` (VARCHAR2) **NOT NULL** – Name of the statement that needs to be sent to the account.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `PRINT_INVOICE_DETAILS_YN` (VARCHAR2) – Print Invoice Details on Statements Y/N.
- `OWNER_STATEMENT_NAME` (VARCHAR2) – Name of the owner statement report that needs to be send to the owner of the unit.
- `REMINDER_CYCLES` (VARCHAR2) – Indicates if the Reminder Cycle generation is based on calendar [D]ays or [E]nd of Month.
- `LETTER_NAME_END_OF_MONTH` (VARCHAR2) – Letter name that is send every end of month when the Reminder Cycle is set to [E]nd of Month.
- `DAY_FOR_FINANCE_CHARGE` (NUMBER) – Day of the month when Night Audit will check for older invoices to post finance charges onto a new invoice.
- `FINANCE_CHARGE_AMOUNT` (NUMBER) – Amount or Fee to charge to the Account for overdue invoices.
- `FINANCE_CHARGE_PERCENTAGE` (NUMBER) – Percentage to apply to the sum of older invoices.
- `OWNER_CASHBOOK_NAME` (VARCHAR2) – Name of the owner cashbook report to be given to auditors.
- `AGING_DELAY_DAYS` (NUMBER) – Stores the aging delay in days which is used by the ar_unpaid report.
- `UNALLOCATED_PAYMENTS_YN` (VARCHAR2) – Used to include unallocated payments in the calculation of the finance charges.
- `OWNER_SUMMARY_NAME` (VARCHAR2) – Name of the owner summary report that needs to be send to the owner of the unit.
- `STATEMENT_TYPE_MODE` (VARCHAR2) – Indicates if the Account Type will utilize the '(B)alance Brought Forward� single line or '(I)ndividual Open Items�  when generating statements.
- `MIN_DAYS_OLDER` (NUMBER) – Min Number of days to consider older invoices for the account to post finance charges.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.AR$_ACCOUNT.RESORT **constraint** OPERA.AR$_ACCOUNT_TYPES.RESORT (confidence 0.9)
- OPERA.AR$_ACCOUNT.ACCOUNT_TYPE_ID **constraint** OPERA.AR$_ACCOUNT_TYPES.ACCOUNT_TYPE_ID (confidence 0.9)
- OPERA.AR$_REMINDER_CYCLE.RESORT **constraint** OPERA.AR$_ACCOUNT_TYPES.RESORT (confidence 0.9)
- OPERA.AR$_REMINDER_CYCLE.ACCOUNT_TYPE_ID **constraint** OPERA.AR$_ACCOUNT_TYPES.ACCOUNT_TYPE_ID (confidence 0.9)