# OPERA.MAIL_SUBQUERY

## Columns
- `SUBQUERY_ID` (NUMBER) **NOT NULL** – Primary Key ID.
- `SUBQUERY_CODE` (VARCHAR2) **NOT NULL** – Unique sub-query code for a SOURCE_ID, used for sub-query updates.
- `DESCRIPTION` (VARCHAR2) – Description of the sub-query purpose.
- `SOURCE_ID` (NUMBER) **NOT NULL** – Links this Subquery to the MAIL_SOURCE table.
- `SUBQUERY_TEXT` (VARCHAR2) **NOT NULL** – Stores a SQL sub-query that links tables in the sub query with the master table defined by the SOURCE_ID.
- `PLACEHOLDER` (VARCHAR2) – Tag to be used in subquery_text to insert conditions in the subquery.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MAIL_SUBQUERY.SOURCE_ID **constraint** OPERA.MAIL_SOURCE.SOURCE_ID (confidence 0.9)
- OPERA.MAIL_OPERATOR.SUBQUERY_ID **constraint** OPERA.MAIL_SUBQUERY.SUBQUERY_ID (confidence 0.9)