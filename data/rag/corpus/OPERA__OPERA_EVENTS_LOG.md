# OPERA.OPERA_EVENTS_LOG

## Columns
- `BILL_NO` (NUMBER) – Bill number.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `BUSINESS_DATE` (DATE) – The date on which the transaction gets posted.
- `NAME_ID` (NUMBER) – Reference to the name that owns this record.
- `INVOICE_NO` (NUMBER) – Invoice number.
- `DISCREPANCY_FOUND` (VARCHAR2) – Event type.
- `PROGRAM_NAME` (VARCHAR2) – Program name.
- `EXPECTED_BEHAVIOR` (VARCHAR2) – Expected behavior.
- `EVENT_TYPE` (VARCHAR2) – Event Type.
- `ERROR_MSG` (VARCHAR2) – Error message.
- `INSERT_USER` (NUMBER) – Insert user.
- `INSERT_DATE` (DATE) – Insert date.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `LOG_ID` (NUMBER) **NOT NULL** – Oracle Sequence to uniquely identify this record.
- `FOLIO_TYPE` (VARCHAR2) – Folio type.
- `QUEUE_NAME` (VARCHAR2) – Queue name associated.
- `RESV_NAME_ID` (NUMBER) – Number which indicates which guest this posting belongs to. This is an internal representation of a guest.
- `TRX_NO` (NUMBER) – Transaction number.
- `FUNCTIONAL_AREA` (VARCHAR2) – Functional area associated to the event.

## Synonyms
- opera (weight 4.789999999999991)