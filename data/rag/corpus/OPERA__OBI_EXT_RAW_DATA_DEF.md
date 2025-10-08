# OPERA.OBI_EXT_RAW_DATA_DEF

## Columns
- `DATAMART_NAME` (VARCHAR2) **NOT NULL** – Datamart Name.
- `RAW_DATA_NAME` (VARCHAR2) **NOT NULL** – Raw Data Name.
- `DESCRIPTION` (VARCHAR2) – Raw Data Description.
- `EXT_NAME` (VARCHAR2) – XML Tag name of External Data file.
- `EXT_HDR_NAME` (VARCHAR2) – External file XML Header name.
- `ORDER_BY` (NUMBER) – Order by sequence of Raw data import.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `BI_TABLE_YN` (VARCHAR2) – Indicates if the Opera Table Name exists in BI Schema.
- `XML_FORMAT_YN` (VARCHAR2) – Flag Indicates if External file format is of XML type.
- `FILE_NAME_LIKE` (VARCHAR2) – External file name partial string.
- `OPERA_TABLE_NAME` (VARCHAR2) – Opera Table Name where this data will be stored.

## Synonyms
- opera (weight 4.789999999999991)