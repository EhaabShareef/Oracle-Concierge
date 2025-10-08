# OXI.INT_XML_SCHEMA_VERSION

> Stores the xml class information for each version supported by OXI. This needs to be popluated thru a SID script.

## Columns
- `VERSION` (VARCHAR2) **NOT NULL** – Version information for the xml schemas supported by OXI. eg., V1, V2 and so on.
- `XMLTYPE` (VARCHAR2) **NOT NULL** – Valid xml types supported/processed by OXI. These are the module names.
- `CLASS` (VARCHAR2) **NOT NULL** – Valid xml class information for each xml type.

## Synonyms
- opera (weight 4.789999999999991)