# OPERA.AR$_STMT_HISTORY

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ACCOUNT_CODE` (NUMBER) **NOT NULL** – Internal number to identify the AR Account.
- `STMT_SENT_DATE` (DATE) **NOT NULL** – Date and time on which the statement was sent.
- `TRUNC_STMT_SENT_DATE` (DATE) **NOT NULL** – Date on which the statement was sent. (This does not carry time component)
- `ACCOUNT_NO` (VARCHAR2) **NOT NULL** – AR account number.
- `FORWARD_DATE` (DATE) – Balance forward date.  The date of last statement sent, Or user entered forward date while sending the statement.
- `TILL_DATE` (DATE) – Until date entered in the batch statements to generate the statement.
- `FROM_DATE` (DATE) – Last activity date entered in the batch statements to generate the statement.
- `TO_DATE` (DATE) – Last activity end date in the batch statements to generate the statement.
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (VARCHAR2) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (VARCHAR2) – The user that modified the record
- `REPORT_NAME` (VARCHAR2) – Statement name used when generating the Statement.
- `STATEMENT_NO` (NUMBER) – Indicates the statement number linked to a specific invoice.
- `GUID` (RAW) – Unique Row Identifier.
- `PROMOTIONAL_TEXT` (VARCHAR2) – User enterable text to show on the statement.
- `PRINTZERO_YN` (VARCHAR2) – Whether to print zero balance accounts or not as selected in Batch statements form.
- `PRINTFULL_YN` (VARCHAR2) – Whether to include the zero balanced  transactions or not.

## Synonyms
- opera (weight 4.789999999999991)