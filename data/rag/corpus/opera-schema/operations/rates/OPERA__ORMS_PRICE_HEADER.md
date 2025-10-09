# OPERA.ORMS_PRICE_HEADER

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `HEADER_ID` (NUMBER) **NOT NULL** – Internal ID.
- `YIELD_CATEGORY` (VARCHAR2) **NOT NULL** – ORMS yield category code.
- `BEGIN_DATE` (DATE) **NOT NULL** – Begin date of the rule.
- `END_DATE` (DATE) **NOT NULL** – End date of the rule.
- `DAY1` (VARCHAR2) – Valid for first day of week.
- `DAY2` (VARCHAR2) – Valid for second day of week.
- `DAY3` (VARCHAR2) – Valid for third day of week.
- `DAY4` (VARCHAR2) – Valid for fourth day of week.
- `DAY5` (VARCHAR2) – Valid for fifth day of week.
- `DAY6` (VARCHAR2) – Valid for sixth day of week.
- `DAY7` (VARCHAR2) – Valid for seventh day of week.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ORMS_PRICE_DETAILS.RESORT **constraint** OPERA.ORMS_PRICE_HEADER.RESORT (confidence 0.9)
- OPERA.ORMS_PRICE_DETAILS.HEADER_ID **constraint** OPERA.ORMS_PRICE_HEADER.HEADER_ID (confidence 0.9)