# OPERA.EXP_FILE_DTL

## Columns
- `EXP_FILE_ID` (NUMBER) **NOT NULL** – File name Id refer to File Id of Exp_file_Hdr Table
- `EXP_FILE_DTL_ID` (NUMBER) **NOT NULL** – Unique Id
- `COL_NAME` (VARCHAR2) – Name of the column to Export
- `COL_LENGTH` (NUMBER) – Length of the column
- `COL_FORMAT` (VARCHAR2) – Column Format
- `COL_ALIGNMENT` (VARCHAR2) – Column Alignment
- `ORDER_BY` (NUMBER) – Order of the Column
- `COL_TYPE` (VARCHAR2) – Type of the column
- `DATABASE_YN` (VARCHAR2) – DataBase Column Flag
- `FORMULA` (VARCHAR2) – Formula for the Formula Column
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `PROMPT_YN` (VARCHAR2) – Flag which tells Include prompt in Export Data or not
- `DEFAULT_VALUE` (VARCHAR2) – Default  value of the column
- `GEN_DATA_TYPE` (VARCHAR2)
- `IGNORE_LENGTH_YN` (VARCHAR2)
- `XML_COL_TYPE` (VARCHAR2) – Indicates the type of XML Column
- `ADD_SOURCE_VIEW` (VARCHAR2) – Additional Source View for XML Complex Elements
- `FILTER` (VARCHAR2) – Filter on the Additional Source View for XML Complex Elements
- `TAG_REQUIRED_YN` (VARCHAR2) – Indicates if the tag is always required even if the value is null.
- `XML_ATTRIBUTE_YN` (VARCHAR2) – Indicates if the column is an attribute of the parent element.
- `RESORT` (VARCHAR2) – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.
- `EXP_DTL_LINK_ID` (NUMBER) – Exp_file_dtl_id for XML complex element columns

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EXP_FILE_DTL.EXP_FILE_ID **constraint** OPERA.EXP_FILE_HDR.EXP_FILE_ID (confidence 0.9)