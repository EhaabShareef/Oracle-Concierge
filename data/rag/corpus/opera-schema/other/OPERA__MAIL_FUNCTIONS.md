# OPERA.MAIL_FUNCTIONS

## Columns
- `FUNCTION_ID` (NUMBER) **NOT NULL** – Artificial primary key.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Function description.
- `DATA_TYPE` (VARCHAR2) **NOT NULL** – The return data type of the function.
- `SOURCE_ID` (NUMBER) **NOT NULL** – Indicates the source_id to which the function belongs to. -1 is applicable to all sources.
- `FUNCTION_CODE` (VARCHAR2) **NOT NULL** – Unique code of the function.
- `HAS_PARAMETER_YN` (VARCHAR2) **NOT NULL** – Indicates if the function has a parameter.
- `PARAMETER_DATA_TYPE` (VARCHAR2) **NOT NULL** – The parameter data type.
- `DEFAULT_YN` (VARCHAR2) **NOT NULL** – Indicates if this a default function.
- `REALISATION` (VARCHAR2) **NOT NULL** – The programmatical representation of the function, e.g. pms_p.business_date+^PARAM
- `VISUALISATION` (VARCHAR2) **NOT NULL** – The visual representation of the function to the user, e.g. Business Date + ^PARAM
- `EXECUTE_YN` (VARCHAR2) **NOT NULL** – Indicates if the content of the VISUALISATION column will be executed via dynamic SQL.

## Synonyms
- opera (weight 4.789999999999991)