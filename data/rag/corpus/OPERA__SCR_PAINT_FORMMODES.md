# OPERA.SCR_PAINT_FORMMODES

## Columns
- `FORM_NAME` (VARCHAR2) **NOT NULL**
- `FORM_MODE` (VARCHAR2)
- `FORM_ID` (VARCHAR2) **NOT NULL**
- `FORM_DESC` (VARCHAR2)
- `MODE_DESC` (VARCHAR2)
- `APPLICATION` (VARCHAR2)
- `DISPLAY_MODE` (VARCHAR2)
- `SORT_ORDER` (NUMBER)
- `MODE_SORT_ORDER` (NUMBER)
- `FORM_MULTI_SAVE_YN` (VARCHAR2)
- `FORM_VIEW` (VARCHAR2)
- `CHECK_LICENSE_YN` (VARCHAR2)
- `FORM_FIELDS_QUERY` (VARCHAR2) – This column contains the SQL to select the field for Screen Painting Condition field list - if empty/blank a hardcoded default is used

## Synonyms
- opera (weight 4.789999999999991)