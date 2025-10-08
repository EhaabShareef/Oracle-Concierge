# OPERA.FISCAL_BE_RQ_RS_DETAILS

## Columns
- `REQUEST_ID` (NUMBER) **NOT NULL** – Request ID populated by an Oracle Sequence.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `BUSINESS_DATE` (DATE) **NOT NULL** – Business Date.
- `RQ_RS_TYPE` (VARCHAR2) **NOT NULL** – Type of the response, possible values: ERROR,  WARNING, RESPONSE.
- `RQ_RS_NAME` (VARCHAR2) **NOT NULL** – Name of the response element.
- `RQ_RS_VALUE` (VARCHAR2) – Value of the response element.
- `RQ_RS_OLD_VALUE` (VARCHAR2) – Old value of the response element.
- `SCOPE_FROM` (DATE) – Scope From value of the response element.
- `SCOPE_TO` (DATE) – Scope To value of the response element.
- `ELEMENT_SEQ` (NUMBER) – Element Sequence of the response element.
- `ELEMENT_TYPE` (VARCHAR2) – Element Type of the response element.
- `ELEMENT_ROLE` (VARCHAR2) – Element Role of the response element.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user who created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user who modified this record.

## Synonyms
- opera (weight 4.789999999999991)