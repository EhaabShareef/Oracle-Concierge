# OPERA.OBI_SIZING_DTL

## Columns
- `SIZING_ID` (NUMBER) **NOT NULL** – Internal Seq. ID from Table OBI_SIZING_HDR
- `VALUE_NAME` (VARCHAR2) **NOT NULL** – Name of the Value Type. Eg. RESORT, CUBE etc
- `VALUE_SEQ` (NUMBER) **NOT NULL** – Numbered sequence ID.
- `VALUE` (VARCHAR2) – The actual Value of the above Value Name.
- `VALUE_DATATYPE` (VARCHAR2) – The Datatype of the above value. Eg CHAR, NUMBER, DATE, DATETIME etc
- `VALUE_FORMAT` (VARCHAR2) – Format mask of the above above value.
- `INSERT_USER` (NUMBER) **NOT NULL** – ID of the user who inserted this record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was inserted.
- `UPDATE_USER` (NUMBER) **NOT NULL** – ID of the user who updated this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated.
- `VALUE_TYPE` (VARCHAR2) **NOT NULL** – Code for the Type of Value stored in this row. Eg. PARAMETER, RESULT, INTERNAL etc

## Synonyms
- opera (weight 4.789999999999991)