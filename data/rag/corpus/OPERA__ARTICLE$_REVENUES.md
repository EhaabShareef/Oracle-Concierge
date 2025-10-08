# OPERA.ARTICLE$_REVENUES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `TRX_DATE` (DATE) **NOT NULL** – Transaction Date to which this record applies.
- `ARTICLE_ID` (NUMBER) **NOT NULL** – Internal Article ID from article$_codes table.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `TIMES_USED` (NUMBER) – Number of times the article code has been used for the current date.
- `ARTICLE_CODE` (VARCHAR2) **NOT NULL** – Article Code from article$_codes table.
- `TRX_CODE` (VARCHAR2) **NOT NULL** – Transaction Code to which this record belongs to.
- `AMOUNT` (NUMBER) – Transaction Code associated with this transaction and article code.

## Synonyms
- opera (weight 4.789999999999991)