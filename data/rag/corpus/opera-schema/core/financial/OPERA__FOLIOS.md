# OPERA.FOLIOS

## Columns
- `FOLIO_STATUS` (VARCHAR2) – The status to identify whether a guest is getting checked out.
- `CURR_EXCH_RNO` (NUMBER) – Internal number to represent the currency exchange receipt number.
- `CHECK_EXCH_RNO` (NUMBER) – Internal number to represent the check exchange receipt number.
- `FOLIO_NO` (NUMBER) **NOT NULL** – Internally generated number for each  folio window.
- `STATE` (VARCHAR2) **NOT NULL** – Determines the state of printing
- `NUMBER_REPRINTS` (NUMBER) – Number Reprints.
- `TIMESTAMP` (DATE) **NOT NULL** – Date on which the folio is created or date of the checkout.
- `CASHIER_ID` (NUMBER) – Cashier Id.
- `FOLIO_STYLE` (VARCHAR2) **NOT NULL** – One of 19 folio styles.
- `NAME_ID` (NUMBER) **NOT NULL** – Name Id.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `FOLIO_VIEW` (NUMBER) **NOT NULL** – Folio Window.
- `RESV_NAME_ID` (NUMBER) – Reservation Name Id.
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `FLT_TYPE` (VARCHAR2) – Identify the FOLIO TYPE.
- `TEMPLATE_PATH` (VARCHAR2) – Template path for report defination
- `PHONE_DETAILS` (VARCHAR2) – Phone details.
- `PROCESS_IDENT` (VARCHAR2) – Identifying the process
- `NO_OF_PERSONS` (NUMBER) – How many users are accessing particular folio
- `FO_DATE` (DATE) – Date when folio is created
- `BILL_NO` (NUMBER) – Bill Number.
- `REVISION_NO` (NUMBER) – Revision Number.
- `FOLIO_SEQ_NO` (NUMBER) **NOT NULL** – Unique number to identify the entry.
- `BILL_GENERATION_DATE` (DATE) – Date on which the Bill is generated.
- `FOLIO_TYPE` (VARCHAR2) – Folio type This would be populated for specific countries
- `POSTIT_YN` (VARCHAR2) – Indicates whether this is a transaction generated from PostIt.
- `POSTIT_NO` (NUMBER) – Internal sequence number for the PostIt transaction.
- `RESV_DEPT_RNO` (NUMBER) – Internal number to represent the deposit receipt number.

## Synonyms
- opera (weight 4.789999999999991)