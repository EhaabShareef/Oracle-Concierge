# OPERA.OBI_EXT_RAW_DATA_COLUMN

## Columns
- `DATAMART_NAME` (VARCHAR2) **NOT NULL** – Datamart Name.
- `RAW_DATA_NAME` (VARCHAR2) **NOT NULL** – Raw Data Name.
- `COLUMN_NAME` (VARCHAR2) **NOT NULL** – Column Name.
- `DATA_TYPE` (VARCHAR2) **NOT NULL** – Data Type of external column.
- `INT_COL_NAME` (VARCHAR2) – Internal Column name in table OBI_EXT_RAW_DATA.
- `EXT_COL_NAME` (VARCHAR2) – External Column name in external file.
- `OPERA_COL_NAME` (VARCHAR2) – Opera Table Column Name.
- `COLUMN_DESC` (VARCHAR2) – Column Description.
- `DIM_MEAS_DM` (VARCHAR2) – Future use.
- `TIME_FRAME_DATE_YN` (VARCHAR2) – Future use.
- `FORMULA` (VARCHAR2) – Formula to convert external data.
- `ORDER_BY` (NUMBER) – Sequence of the columns
- `DATA_LENGTH` (NUMBER) – Maximum Data length.
- `HDR_COL_YN` (VARCHAR2) – Flag indicating if this is a header column.
- `COLUMN_SEPERATOR` (VARCHAR2) – Column seperator string. Used when data is seperated by string seperators.
- `PARENT_COLUMN_NAME` (VARCHAR2) – Parent column name. Used when data group as part of parent column.
- `EXT_ATTR_COLUMN` (VARCHAR2) – Indicates that this column is attribute of XML Tag.
- `FORMAT_MASK` (VARCHAR2) – Format mask of the column.
- `OPERA_FORMULA` (VARCHAR2) – Formula to covent raw data to store in opera table.
- `OPERA_FORMAT_MASK` (VARCHAR2) – Format mask of raw data to store in opera table.
- `OPERA_CONVERSION_CODE` (VARCHAR2) – Opera Conversion Code.
- `OPERA_DELETE_YN` (VARCHAR2) – Delete Opera Data matching this column value before insert.
- `PRIMARY_KEY_YN` (VARCHAR2) – Flag which indicates if this is part of the primary key.

## Synonyms
- opera (weight 4.789999999999991)