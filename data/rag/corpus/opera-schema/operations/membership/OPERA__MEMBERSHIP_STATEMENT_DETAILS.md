# OPERA.MEMBERSHIP_STATEMENT_DETAILS

## Columns
- `MEMBER_STATEMENT_ID` (NUMBER) **NOT NULL** – System generated id.
- `STATEMENT_BATCH_ID` (NUMBER) **NOT NULL** – System generated id.
- `MEMBERSHIP_ID` (NUMBER) **NOT NULL** – Identifies the member for which statement is run.
- `PRINT_YN` (VARCHAR2) **NOT NULL** – Specifies if the statement is to be sent to this member or not.
- `STATUS` (VARCHAR2) **NOT NULL** – Status of the statement. Completed/ Printed/ Error.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `OPENING_BALANCE` (NUMBER) – Opening balance for this statement.
- `ST_CREDIT_POINTS` (NUMBER) – Total +ve points for the statement.
- `ST_DEBIT_POINTS` (NUMBER) – Total _ve points for the statement
- `ST_AWARDS_CONSUMED` (NUMBER) – Total Points in  award consumed.
- `YTD_CREDIT_POINTS` (NUMBER) – Total +ve points for the year to date.
- `YTD_DEBIT_POINTS` (NUMBER) – Total _ve points for the year to date
- `YTD_AWARDS_CONSUMED` (NUMBER) – Total Points in  award consumed year to date.
- `TOTAL_CREDIT_POINTS` (NUMBER) – Total +ve points.
- `TOTAL_DEBIT_POINTS` (NUMBER) – Total _ve points.
- `TOTAL_AWARDS_CONSUMED` (NUMBER) – Total Points in  award consumed.
- `ST_NO_RECORDS` (NUMBER) – Total number of records included in the statement.
- `ST_STAY_POINTS` (NUMBER) – Total stay points for this time period.
- `ST_NIGHT_POINTS` (NUMBER) – Total night points for this time period.
- `ST_REVENUE_POINTS` (NUMBER) – Total revenue points for this time period.
- `YTD_STAY_POINTS` (NUMBER) – Year to date stay points.
- `YTD_NIGHT_POINTS` (NUMBER) – Year to date night points.
- `YTD_REVENUE_POINTS` (NUMBER) – Year to date revenue points.
- `TOTAL_NIGHT_POINTS` (NUMBER) – Total night points for this member.
- `TOTAL_REVENUE_POINTS` (NUMBER) – Total revenue points for this member.
- `ST_NAME_ID` (NUMBER) – Name id of the member when statement was generated.
- `ST_MEMBERSHIP_CARD_NO` (VARCHAR2) – Membership Card No when statement was generated.
- `ST_MEMBERSHIP_LEVEL` (VARCHAR2) – Level of member  when statement was generated.
- `ST_DISPLAY_NAME` (VARCHAR2) – Display Name.
- `USER_KEYWORD` (VARCHAR2) – User defined keyword for searching records.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.
- `TOTAL_STAY_POINTS` (NUMBER) – Total stay points for this member.
- `STATEMENT_NOTES` (VARCHAR2) – User Notes  if any. These will be printed on the statement.
- `ERROR_LOG` (VARCHAR2) – Error Generated in any while running the statement.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MEMBERSHIP_STATEMENT_DETAILS.STATEMENT_BATCH_ID **constraint** OPERA.MEMBERSHIP_STATEMENT_HEADER.STATEMENT_BATCH_ID (confidence 0.9)