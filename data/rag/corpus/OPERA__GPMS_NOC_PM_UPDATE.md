# OPERA.GPMS_NOC_PM_UPDATE

## Columns
- `BEGIN_DATE` (DATE) **NOT NULL** – Legacy block bgegin date; used to find the matching block in OPERA.
- `END_DATE` (DATE) **NOT NULL** – Legacy block end date; used to find the matching block in OPERA.
- `LEGACY_NO` (VARCHAR2) **NOT NULL** – Unique ID from legacy system; used to find the matching reservation in OPERA.
- `CI_FOLIO_RECORD_ID` (VARCHAR2) – Will create a record in table external_reference of type MICI .
- `OPPORTUNITY_ID` (VARCHAR2) – Will be populated into UDFC12 in OPERA.
- `PAYMENT_METHOD` (VARCHAR2) – Default payment method for reservation.
- `PM_NAME` (VARCHAR2) – PM Name; used as the name of the group profile.
- `CONTACT_NAME` (VARCHAR2) – Contact Name; UDFC02 on reservation.
- `ACCOUNT_NAME` (VARCHAR2) – Account Name; account is either a company or travel agent dependent on COMPANY_AGENT_CT.
- `ADDRESS_TYPE` (VARCHAR2) – Address Type.
- `ACC_ADDRESS_1` (VARCHAR2) – Account Address 1.
- `ACC_ADDRESS_2` (VARCHAR2) – Account Address 2.
- `ACC_CITY` (VARCHAR2) – Account City.
- `ACC_STATE` (VARCHAR2) – Account State.
- `ACC_POSTAL_CODE` (VARCHAR2) – Account Postal Code.
- `ACC_COUNTRY` (VARCHAR2) – Account Country.
- `PHONE_TYPE` (VARCHAR2) – Phone Type.
- `ACC_PHONE_NO` (VARCHAR2) – Account Phone No.
- `CI_ACC_NO` (VARCHAR2) – CI Account No.
- `SALES_MGR_NAME` (VARCHAR2) – Sales Manager Name; stored as a reservation comment.
- `SEQ_NO` (NUMBER) – Unique sequence number; populated by SQL Loader and used internally during processing.
- `PROCESSED_YN` (VARCHAR2) – Indicates if the record has been processed successfully; used internally during processing.
- `RESORT` (VARCHAR2) **NOT NULL** – Property code; used to find the matching reservation in OPERA.
- `ALLOTMENT_CODE` (VARCHAR2) **NOT NULL** – Mini-Hotel Code; used to find the matching block in OPERA.
- `COMPANY_AGENT_CT` (VARCHAR2) – Company or Agent Flag; used to decide whether to create a company or travel agent profile.

## Synonyms
- opera (weight 4.789999999999991)