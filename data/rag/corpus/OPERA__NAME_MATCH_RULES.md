# OPERA.NAME_MATCH_RULES

## Columns
- `RULE_TYPE` (VARCHAR2) **NOT NULL** – Rule type. MATCH POINTS , THRESHOLD, MATCH CRITERIA, DO NOT MERGE.
- `RULE_CODE` (VARCHAR2) **NOT NULL** – Code that identify the rule.
- `NAME_TYPE` (VARCHAR2) **NOT NULL** – Type of name rule is applied to.
- `KEY_VALUES` (VARCHAR2) – Types of values points to be matched on.
- `POINTS` (NUMBER) – Number of points.
- `RULE_VALUES` (VARCHAR2) – Rule values.
- `CAN_DELETE_YN` (VARCHAR2) – If user can delete the record or not.
- `SID_TEMPLATE_YN` (VARCHAR2) – SID Template data Record.
- `INACTIVE_DATE` (DATE) – Inactive date of the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The User who created the record.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who last updated the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.

## Synonyms
- opera (weight 4.789999999999991)