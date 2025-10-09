# OPERA.BOF_POPULATE_DATA

## Columns
- `SESS_ID` (NUMBER) – Internal number to identify the Uniqueness of the Records Populated during the Export
- `RECORD_ID` (NUMBER) – Internal Number
- `OUTPUT_VALUE` (VARCHAR2) – Data exported during the Export
- `TRX_CODE` (VARCHAR2) – Transaction Code that got exported.
- `ORDER_BY` (NUMBER) – Internal number to order exported data.
- `RECORD_SUBTYPE` (VARCHAR2) – Stores the values of various record subtypes i.e. : document_info / general_info / positive_charge / negative_charge.
- `CHILD_RECORD_SUBTYPE` (VARCHAR2) – Contains the child records for record_subtype column.

## Synonyms
- opera (weight 4.789999999999991)