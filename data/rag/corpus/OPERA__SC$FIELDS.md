# OPERA.SC$FIELDS

## Columns
- `TABLENAME` (VARCHAR2) **NOT NULL** – Table Name
- `FIELDNAME` (VARCHAR2) **NOT NULL** – Field Name
- `LANGUAGE` (VARCHAR2) **NOT NULL** – Language Code
- `REAL_TABLE` (VARCHAR2) **NOT NULL** – Physical Table name
- `REAL_FIELD` (VARCHAR2) – Physical Field name
- `DESCRIPTION` (VARCHAR2) – Field Description
- `OBJ_TYPE` (VARCHAR2) – Object Type
- `TRACE_GROUP` (VARCHAR2) – Trace Group Code
- `DATA_TYPE` (VARCHAR2) – Data Type: Character, Date. Number
- `LOV_YN` (VARCHAR2) – List of Values attached ?
- `USER_DESCRIPTION` (VARCHAR2)
- `MAILING_YN` (VARCHAR2) – Display Field for Mailing Query
- `FOLIO_XML_YN` (VARCHAR2) – Display Field for Folio XML Mapping
- `FIELD_DEFAULTS_YN` (VARCHAR2) – Display Field for Field Defaults
- `TRACES_YN` (VARCHAR2) – Display Field for Activity Traces
- `FILTER_YN` (VARCHAR2) – Display Field in Filter Definition
- `CONTRACT_YN` (VARCHAR2) – Display Field for Contract Printing
- `START_TAG` (VARCHAR2) – Start Tag used for Folio XML creation
- `END_TAG` (VARCHAR2) – End Tag used for Folio XML creation
- `DEFAULT_VALUE` (VARCHAR2) – Stores default value for current field.
- `SQL_COLUMN` (VARCHAR2) – Contains column name which will be substituted instead of FIELDNAME in SQL statements.
- `DISPLAY_YN` (VARCHAR2) – Display Field in Data Dictionary
- `DATA_INFO` (VARCHAR2) – Code indicates how data is stored in the current field i.e. LOWER/UPPER/DATETIME.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.SC$FIELDS.TRACE_GROUP **constraint** OPERA.TRACE$GROUPS.GROUPCODE (confidence 0.9)