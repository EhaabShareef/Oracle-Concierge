# OPERA.EMP_AVAIL

## Columns
- `AVAIL_ID` (NUMBER) **NOT NULL** – Part of Primary  Key along with Resort columnSystem Generated Sequence no.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `NAME_ID` (NUMBER) **NOT NULL** – Internally this Id is from NAME table -in this context  employee id
- `STARTTIME` (DATE) **NOT NULL** – Starting time in HH:MI format
- `ENDTIME` (DATE) **NOT NULL** – Ending  time in HH:MI format
- `INSERT_USER` (NUMBER) – The user that created the record
- `INSERT_DATE` (DATE) – The date the record was created
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `TEMPLATE_ID` (NUMBER) – Relation to the master template id in SCHEDULE_TEMPLATES

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EMP_AVAIL.RESORT **constraint** OPERA.SCHEDULE_TEMPLATES.RESORT (confidence 0.9)
- OPERA.EMP_AVAIL.TEMPLATE_ID **constraint** OPERA.SCHEDULE_TEMPLATES.TEMPLATE_ID (confidence 0.9)