# OPERA.DYNAMIC_TABULAR_FIELDS

## Columns
- `MODULE_NAME` (VARCHAR2) **NOT NULL** – Module or form name.
- `DISPLAY_SET` (VARCHAR2) **NOT NULL** – Display Mode.
- `BLOCK_NAME` (VARCHAR2) **NOT NULL** – Block Name.
- `FIELD_NAME` (VARCHAR2) **NOT NULL** – Item Name.
- `ORDER_BY` (NUMBER) **NOT NULL** – Order of display.
- `DATA_TYPE` (VARCHAR2) **NOT NULL** – Data type of the field.
- `RESORT` (VARCHAR2) – Property for which setup is done.
- `PROMPT_TEXT` (VARCHAR2) – English prompt text.
- `PROMPT_CODE` (VARCHAR2) – Prompt code for translation.
- `VISIBLE_YN` (VARCHAR2) – Visible or not.
- `INITIAL_VALUE` (VARCHAR2) – Initial value for the field.
- `CASE_RESTRICTION` (VARCHAR2) – Case upper,lower or mixed.
- `ENTITY_NAME` (VARCHAR2) – Entity header name for LOV.
- `SID_YN` (VARCHAR2) – Indicate if it is SID data.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `DEFAULT_TEMPLATE_YN` (VARCHAR2) – Indicate if it is the default  template to copy from.
- `POPULATION_METHOD` (VARCHAR2) – This column have a values SHOW for Template to show the field on the screen and INTERNAL on the regular record with will determine how the value for the filed is populated. By default the column is null.

## Synonyms
- opera (weight 4.789999999999991)