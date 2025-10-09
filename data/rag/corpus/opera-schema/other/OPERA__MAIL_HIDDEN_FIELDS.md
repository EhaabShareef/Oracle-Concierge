# OPERA.MAIL_HIDDEN_FIELDS

## Columns
- `SOURCE_ID` (NUMBER) **NOT NULL** – Indicates for which data source this field should be hidden.
- `FIELD_NAME` (VARCHAR2) **NOT NULL** – Mailing Field Name.
- `TABLE_NAME` (VARCHAR2) **NOT NULL** – Mailing Table Name.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MAIL_HIDDEN_FIELDS.SOURCE_ID **constraint** OPERA.MAIL_SOURCE.SOURCE_ID (confidence 0.9)