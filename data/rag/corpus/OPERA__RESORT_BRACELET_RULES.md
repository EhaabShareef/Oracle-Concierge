# OPERA.RESORT_BRACELET_RULES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `RULE_CODE` (VARCHAR2) **NOT NULL** – The attraction that is located near this property.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Short description of the bracelet rule.
- `QUERY_ID` (NUMBER) **NOT NULL** – Links to MAIL_QUERY.QUERY_ID
- `ORDER_BY` (NUMBER) – Display Sequence.
- `INACTIVE_DATE` (DATE) – The date this record was marked as inactive.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user who modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `RULE_TYPE` (VARCHAR2) **NOT NULL** – Valid values are: ADULT, CHILD, AGE BUCKET 1, AGE BUCKET 2, AGE BUCKET 3, AGE BUCKET 4, AGE BUCKET 5.

## Synonyms
- opera (weight 4.789999999999991)