# OPERA.FOLIO_LAYOUT_CONFIG

## Columns
- `RESORT` (VARCHAR2) – Property this record belongs to
- `RECORD_TYPE` (VARCHAR2) **NOT NULL** – Possible values are FOLIO_HEADER/FOLIO_DETAIL/FOLIO_FOOTER/RESPONSE
- `DESCRIPTION` (VARCHAR2) – User defined description for the record subtype
- `ORDER_BY` (NUMBER) – Creation order for the record subtypes
- `USE_IN_CONFIG_YN` (VARCHAR2) – used only in configuration for record types or can be used in Fiscal folio
- `CAN_DELETE_YN` (VARCHAR2) – User can delete these records or not
- `COLUMN_NAME` (VARCHAR2) – Column Name that needs to be exported
- `FORMAT_COLUMN_YN` (VARCHAR2) – Column shall be formatted using hotel data format masks or not
- `BEGIN_TAG` (VARCHAR2) – Optional Begin Tag Name for each column
- `END_TAG` (VARCHAR2) – Optional End Tag Name for each column
- `CHILD_RECORD_SUBTYPE` (VARCHAR2) – Contains the child records for record_subtype column.
- `GUID` (RAW) – Unique Row Identifier.  Setting it to default
- `FOLIO_TYPE` (VARCHAR2) – Folio Type that this record belongs to
- `DATA_TYPE` (VARCHAR2) – Column data type that needs to be exported
- `RECORD_SUBTYPE` (VARCHAR2) – Holds the values of various record subtypes ie. document_info/general_info/positive_charge/negative_charge

## Synonyms
- opera (weight 4.789999999999991)