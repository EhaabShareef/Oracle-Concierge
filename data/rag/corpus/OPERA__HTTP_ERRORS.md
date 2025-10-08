# OPERA.HTTP_ERRORS

## Columns
- `ID` (NUMBER) **NOT NULL** – Sequencial Identifier (PK).
- `XML_RESPONSE` (CLOB) – Response returned from the Credit Card Vendor in XML format.
- `ERR_MSG` (VARCHAR2) – Oracle message returned from the Credit Card interface.
- `ERROR_DATE` (DATE) **NOT NULL** – Date and Time when Error occured.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)