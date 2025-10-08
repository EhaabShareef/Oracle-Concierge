# OPERA.FISCAL_BE_DETAILS

> This partitioned table will store Request and Response data elements generated during Fiscal Business Events.

## Columns
- `REQUEST_ID` (NUMBER) **NOT NULL** – Request ID populated by an Oracle Sequence.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to
- `BUSINESS_DATE` (DATE) **NOT NULL** – Business Date of the resort
- `RQ_RS_TYPE` (VARCHAR2) **NOT NULL** – Type of the response, possible values: ERROR,  WARNING, RESPONSE.
- `RQ_RS_NAME` (VARCHAR2) **NOT NULL** – Name of the response element.
- `RQ_RS_VALUE` (VARCHAR2) – Value of the request / response element.
- `RQ_RS_OLD_VALUE` (VARCHAR2) – Old Value of the request / response element.
- `SCOPE_FROM` (DATE) – Scope From value of the response element.
- `SCOPE_TO` (DATE) – Scope To value of the response element.
- `ELEMENT_SEQ` (NUMBER) – Element Sequence of the response element.
- `ELEMENT_TYPE` (VARCHAR2) – Element Type of the response element.
- `ELEMENT_ROLE` (VARCHAR2) – Element Role of the response element.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who performed the Fiscal Operation.
- `UPDATE_DATE` (DATE) **NOT NULL** – Update date on which the record is Updated.
- `UPDATE_USER` (NUMBER) **NOT NULL** – Update User who performed the Fiscal Operation.
- `GUID` (RAW) **NOT NULL** – Unique Row Identifier.
- `INSERT_DATE` (DATE) **NOT NULL** – Insert Date on which the record is inserted.
- `BE_PAYLOAD` (XMLTYPE) – Stores the Fiscal Payload, when appropriate, old value and new value of data elements are stored.

## Synonyms
- opera (weight 4.789999999999991)