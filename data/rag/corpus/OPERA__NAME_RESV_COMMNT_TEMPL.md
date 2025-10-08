# OPERA.NAME_RESV_COMMNT_TEMPL

> Names reservation comment templates

## Columns
- `RESV_COMMNT_TEMPL_ID` (NUMBER) **NOT NULL** – Internal resv trace template id
- `NAME_ID` (NUMBER) **NOT NULL** – Foreign key references name.name_id
- `RESORT` (VARCHAR2) **NOT NULL** – Resort for which this template is valid
- `COMMENT_TEXT` (VARCHAR2) – Text of the trace
- `INTERNAL_NOTE` (VARCHAR2) – Internal explicative note
- `GOOD_THROUGH` (DATE) – Trace template valid throug.  After this date, the trace is not used.
- `INACTIVE_DATE` (DATE) – Date this trace template was made inactive
- `INSERT_DATE` (DATE) **NOT NULL** – Date the record was inserted
- `INSERT_USER` (NUMBER) **NOT NULL** – User who inserted the record
- `UPDATE_DATE` (DATE) **NOT NULL** – Date the record was last updated
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who last updated the record

## Synonyms
- opera (weight 4.789999999999991)