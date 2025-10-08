# OPERA.MAIL_TAGS

## Columns
- `SOURCE_ID` (NUMBER) **NOT NULL** – Indicates to which data source this tag belongs to.
- `TAG` (VARCHAR2) **NOT NULL** – Tag Name.
- `TABLE_NAME` (VARCHAR2) **NOT NULL** – Indicates to which table this tag refers to.
- `FIELD_NAME` (VARCHAR2) **NOT NULL** – Indicates to which field this tag refers to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MAIL_TAGS.SOURCE_ID **constraint** OPERA.MAIL_SOURCE.SOURCE_ID (confidence 0.9)