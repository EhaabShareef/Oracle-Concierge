# OPERA.SCRN_ASSIGNMENT_FORMS

## Columns
- `FILE_NAME` (VARCHAR2) **NOT NULL** – Form File Name in upper case.
- `FORM_MODE` (VARCHAR2) – Form Mode.
- `FORM_TERM_CODE` (VARCHAR2) **NOT NULL** – Translation Term Code for Form Description.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.SCRN_ASSIGNMENT_DETAILS_SID.FORM_TERM_CODE **constraint** OPERA.SCRN_ASSIGNMENT_FORMS.FORM_TERM_CODE (confidence 0.9)
- OPERA.SCRN_ASSIGNMENT$_TEMPLATES.FORM_TERM_CODE **constraint** OPERA.SCRN_ASSIGNMENT_FORMS.FORM_TERM_CODE (confidence 0.9)