# OPERA.SCRN_ASSIGNMENT$_TEMPLATES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `TEMPLATE_CODE` (VARCHAR2) **NOT NULL** – Template Code.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Description.
- `ORDER_BY` (NUMBER) – Display Sequence.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `FORM_TERM_CODE` (VARCHAR2) **NOT NULL** – Translation Term Code for Form Description.
- `DEFAULT_ON_OPEN_YN` (VARCHAR2) – Indicates if the associated values in SCRN_ASSIGN_TEMPLATE_DETAILS should be used as the default when the screen opens. Only one record per FORM_TERM_CODE can be set to 'Y'.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.SCRN_ASSIGNMENT$_TEMPLATES.FORM_TERM_CODE **constraint** OPERA.SCRN_ASSIGNMENT_FORMS.FORM_TERM_CODE (confidence 0.9)
- OPERA.SCRN_ASSIGNMENT_DETAILS.RESORT **constraint** OPERA.SCRN_ASSIGNMENT$_TEMPLATES.RESORT (confidence 0.9)
- OPERA.SCRN_ASSIGNMENT_DETAILS.FORM_TERM_CODE **constraint** OPERA.SCRN_ASSIGNMENT$_TEMPLATES.FORM_TERM_CODE (confidence 0.9)
- OPERA.SCRN_ASSIGNMENT_DETAILS.TEMPLATE_CODE **constraint** OPERA.SCRN_ASSIGNMENT$_TEMPLATES.TEMPLATE_CODE (confidence 0.9)