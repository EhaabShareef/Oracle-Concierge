# OPERA.MAIL_SOURCE_FIELDS

## Columns
- `SOURCE_ID` (NUMBER) **NOT NULL** – Mail Source to which this field belongs to.
- `TABLE_NAME` (VARCHAR2) **NOT NULL** – Table name to which this field belongs to.
- `FIELD_NAME` (VARCHAR2) **NOT NULL** – Name of the field.
- `VIRTUAL_YN` (VARCHAR2) **NOT NULL** – Indicates if the field is virtual or not.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MAIL_SOURCE_FIELDS.SOURCE_ID **constraint** OPERA.MAIL_SOURCE.SOURCE_ID (confidence 0.9)