# OPERA.SCHEDULE_TEMPLATES

## Columns
- `TEMPLATE_ID` (NUMBER) **NOT NULL** – Internal No.
- `TEMPLATE_NAME` (VARCHAR2) **NOT NULL** – Template Name given by user
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EMP_AVAIL.RESORT **constraint** OPERA.SCHEDULE_TEMPLATES.RESORT (confidence 0.9)
- OPERA.EMP_AVAIL.TEMPLATE_ID **constraint** OPERA.SCHEDULE_TEMPLATES.TEMPLATE_ID (confidence 0.9)