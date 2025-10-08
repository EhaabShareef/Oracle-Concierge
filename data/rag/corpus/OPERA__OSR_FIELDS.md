# OPERA.OSR_FIELDS

## Columns
- `REPORTID` (NUMBER) **NOT NULL** – pointer to the report in app$_modules.module_id.
- `FIELDNO` (NUMBER) **NOT NULL** – field/column order in the report.
- `FIELDID` (NUMBER) **NOT NULL** – pointer to osr_available_fields.
- `FIELDTYPE` (VARCHAR2) **NOT NULL** – Column/Filter/Group/OrderBy/Report.
- `SUMMARY` (VARCHAR2) – summary function Sum/Count/none or Asc/Desc if FieldType='O'.
- `LABEL` (VARCHAR2) – custom label / value2 for filter / report title for 'R'.
- `WIDTH` (NUMBER) – custom width (in characters)/ param->fieldno for second value.
- `HEIGHT` (NUMBER) – height in characters.
- `ITALIC_YN` (VARCHAR2) – Italic ? or ')' y/n/ -- )/null -- for filter.
- `UNDERLINE_YN` (VARCHAR2) – underline y/n or Not y/n -- N/null -- for filter.
- `TYPE` (VARCHAR2) – Number/Char/Date/DATE.
- `GROUPNO` (NUMBER) – ResetAtGroup if summary/Group Level if G/ param->fieldno for 'F'/ parameter # for 'P'.
- `CONTENT` (VARCHAR2) – column's content.
- `ALIAS` (VARCHAR2) – Alias, please use lowercase letter, e.g. a for reservation_general_view, b for profile_view,c for financial_transactions.
- `RESERVE` (VARCHAR2)
- `INSERT_DATE` (DATE)
- `INSERT_USER` (NUMBER)
- `UPDATE_DATE` (DATE)
- `UPDATE_USER` (NUMBER)
- `XML` (CLOB)
- `FORMAT` (VARCHAR2) – user definable format for displaying columns in simple reports.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `FONTNAME` (VARCHAR2) – font name or value1 for filter.
- `BOLD_YN` (VARCHAR2) – bold? or '(' y/n  -- (/null -- for filter.
- `FONTSIZE` (NUMBER) – column's font size / case_sensitive for 'F' Char.
- `ALIGNMENT` (VARCHAR2) – Custom alignment  -- (And/null/Or  -- for filter) -- template for 'R'.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.OSR_FIELDS.REPORTID **constraint** OPERA.APP$_MODULES.MODULE_ID (confidence 0.9)
- OPERA.OSR_FIELDS.FIELDID **constraint** OPERA.OSR_AVAILABLE_FIELDS.FIELDID (confidence 0.9)