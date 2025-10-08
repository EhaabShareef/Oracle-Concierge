# OPERA.SCRN_ASSIGNMENT_DETAILS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `FORM_TERM_CODE` (VARCHAR2) **NOT NULL** – Translation Term Code for Form Description.
- `TEMPLATE_CODE` (VARCHAR2) **NOT NULL** – Template Code.
- `BLOCK_NAME` (VARCHAR2) **NOT NULL** – Block Name in upper case.
- `ITEM_NAME` (VARCHAR2) **NOT NULL** – Item Name in upper case.
- `ITEM_VALUE` (VARCHAR2) – Value to be assigned to this item: Dates will be stored as 'YYYYMMDD'; Time will be stored as 'HH24:MI:SS'; Business Date Offset will be a numbe,. e.g. 0 =>  default to business_date;1 => default to business_date + 1; -1 => default to business_date - 1.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.SCRN_ASSIGNMENT_DETAILS.FORM_TERM_CODE **constraint** OPERA.SCRN_ASSIGNMENT_DETAILS_SID.FORM_TERM_CODE (confidence 0.9)
- OPERA.SCRN_ASSIGNMENT_DETAILS.BLOCK_NAME **constraint** OPERA.SCRN_ASSIGNMENT_DETAILS_SID.BLOCK_NAME (confidence 0.9)
- OPERA.SCRN_ASSIGNMENT_DETAILS.ITEM_NAME **constraint** OPERA.SCRN_ASSIGNMENT_DETAILS_SID.ITEM_NAME (confidence 0.9)
- OPERA.SCRN_ASSIGNMENT_DETAILS.RESORT **constraint** OPERA.SCRN_ASSIGNMENT$_TEMPLATES.RESORT (confidence 0.9)
- OPERA.SCRN_ASSIGNMENT_DETAILS.FORM_TERM_CODE **constraint** OPERA.SCRN_ASSIGNMENT$_TEMPLATES.FORM_TERM_CODE (confidence 0.9)
- OPERA.SCRN_ASSIGNMENT_DETAILS.TEMPLATE_CODE **constraint** OPERA.SCRN_ASSIGNMENT$_TEMPLATES.TEMPLATE_CODE (confidence 0.9)