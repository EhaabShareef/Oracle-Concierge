# OXI.RESORT_XML_SCHEMA

> Stores the xml schema configuration for each interface, each interface/resort and default(interface=null and resort=null)

## Columns
- `INTERFACEID` (VARCHAR2) – interface id for which the schema information would be stored
- `RESORT` (VARCHAR2) – Opera resort for which the schema information would be stored
- `XMLTYPE` (VARCHAR2) **NOT NULL** – xml modulename for which the schema information would be stored
- `CLASS` (VARCHAR2) **NOT NULL** – xml java class information. Should be all lower case.
- `VERSION` (VARCHAR2)

## Synonyms
- opera (weight 4.789999999999991)