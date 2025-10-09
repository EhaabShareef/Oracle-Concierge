# OPERA.SCREEN_PAINTABLE_FORMS

## Columns
- `FORM_NAME` (VARCHAR2) **NOT NULL** – Name of the form which is being screenpainted
- `APPLICATION` (VARCHAR2) **NOT NULL** – Application which this form is being used.
- `DESCRIPTION` (VARCHAR2) – Description of the Form purpose
- `MANUAL_SP` (VARCHAR2) – Manual Screen Painting (Y,N)
- `DESIGN_MODE` (VARCHAR2) – Form is Available/Not-Available (Y,N) in Design Mode
- `DYNAMIC_CONDITIONS` (VARCHAR2) – If conditions can be written for this form (Y,N)
- `UDFS` (VARCHAR2) – Form contains UDF fields (Y,N)
- `COMMENTS` (VARCHAR2) – Internal
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)