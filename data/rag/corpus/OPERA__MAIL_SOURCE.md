# OPERA.MAIL_SOURCE

## Columns
- `SOURCE_ID` (NUMBER) **NOT NULL** – Primary Key.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Source description.
- `SOURCE_ORDER` (NUMBER) **NOT NULL** – Display Sequence.
- `COLUMN1` (VARCHAR2) – Column names shown as first column in the query result.
- `COLUMN2` (VARCHAR2) – Column names shown as second column in the query result.
- `DESCRIPTION3` (VARCHAR2) – Description of the third column in the query result.
- `NUMBER_COLUMN1` (VARCHAR2) – Number column used for unique identifying row in the query result. If null - column not used for identification.
- `NUMBER_COLUMN2` (VARCHAR2) – Number column used for unique identifying row in the query result. If null - column not used for identification.
- `CHAR_NULL1_YN` (VARCHAR2) – Character column for unique row identification can contain NULL values.
- `NUMBER_NULL1_YN` (VARCHAR2) – Number column for unique row identification can contain NULL values.
- `NUMBER_NULL2_YN` (VARCHAR2) – Number column for unique row identification can contain NULL values.
- `ACTIVITY_ACCOUNT` (VARCHAR2) – Column name referencing to ACCOUNT_ID. Used for activity creation.
- `ACTIVITY_CONTACT` (VARCHAR2) – Column name referencing to CONTACT_ID. Used for activity creation.
- `ACTIVITY_BOOKING` (VARCHAR2) – Column name referencing to BOOK_ID. Used for activity creation.
- `REQUEST_NAME` (VARCHAR2) – Column name referencing to NAME_ID. Used for profile request functionality.
- `REQUEST_KEY` (VARCHAR2) – List of columns used to identify rows in PROFILE_REQUEST.
- `REQUEST_KEY_COLUMN` (VARCHAR2) – List of columns used to identify rows in current source for PROFILE_REQUEST.
- `COLUMN1_KEY` (VARCHAR2) – SQL expression used as a key for the first column in the query result.
- `COLUMN2_KEY` (VARCHAR2) – SQL expression used as a key for the second column in the query result.
- `COLUMN3_KEY` (VARCHAR2) – SQL expression used as a key for the third column in the query result.
- `RESERVATION_KEY` (VARCHAR2) – Column name referencing to RESV_NAME_ID. Used for global alert functionality.
- `DESCRIPTION1_TRANSLATION` (VARCHAR2) – Stores the TERM_CODE to be used to translate DESCRIPTION1 column.
- `DESCRIPTION2_TRANSLATION` (VARCHAR2) – Stores the TERM_CODE to be used to translate DESCRIPTION2 column.
- `DESCRIPTION3_TRANSLATION` (VARCHAR2) – Stores the TERM_CODE to be used to translate DESCRIPTION3 column.
- `DISTINCT_YN` (VARCHAR2) – Indicate if current source use distinct functionality.
- `USE_ONCE_COLUMNS_YN` (VARCHAR2) – Indicates that any column in a condition can only be used once.
- `QUERY_HINT` (VARCHAR2) – Stores the hint to be used in the query statement.
- `RESORT_KEY_COLUMN` (VARCHAR2) – Column name referring to RESORT.
- `RESORT_YN` (VARCHAR2) – Indicates if a source is property specific.
- `DESCRIPTION1` (VARCHAR2) – Description of the first column in the query result.
- `DESCRIPTION2` (VARCHAR2) – Description of the second column in the query result.
- `JOIN_CONDITION` (VARCHAR2) – Join condition used for join all tables in current source.
- `COLUMN3` (VARCHAR2) – Column names shown as thrid column in the query result.
- `CHAR_COLUMN1` (VARCHAR2) – Character column used for unique identifying row in the query result. If null - column not used for identification.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MAIL_QUERY.SOURCE_ID **constraint** OPERA.MAIL_SOURCE.SOURCE_ID (confidence 0.9)
- OPERA.MAIL_FIELD_LIST.SOURCE_ID **constraint** OPERA.MAIL_SOURCE.SOURCE_ID (confidence 0.9)
- OPERA.MAIL_VIEW.SOURCE_ID **constraint** OPERA.MAIL_SOURCE.SOURCE_ID (confidence 0.9)
- OPERA.MAIL_SUBQUERY.SOURCE_ID **constraint** OPERA.MAIL_SOURCE.SOURCE_ID (confidence 0.9)
- OPERA.MAIL_TABLES.SOURCE_ID **constraint** OPERA.MAIL_SOURCE.SOURCE_ID (confidence 0.9)
- OPERA.MAIL_TAGS.SOURCE_ID **constraint** OPERA.MAIL_SOURCE.SOURCE_ID (confidence 0.9)
- OPERA.MAIL_HITLIST.SOURCE_ID **constraint** OPERA.MAIL_SOURCE.SOURCE_ID (confidence 0.9)
- OPERA.MAIL_HIDDEN_FIELDS.SOURCE_ID **constraint** OPERA.MAIL_SOURCE.SOURCE_ID (confidence 0.9)
- OPERA.MAIL_SOURCE_FIELDS.SOURCE_ID **constraint** OPERA.MAIL_SOURCE.SOURCE_ID (confidence 0.9)