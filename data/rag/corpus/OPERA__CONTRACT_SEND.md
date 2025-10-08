# OPERA.CONTRACT_SEND

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `ALLOTMENT_HEADER_ID` (NUMBER) **NOT NULL** – Business Block ID.
- `CONTRACT_SEND_ID` (NUMBER) **NOT NULL** – Contract Send ID, internal sequence.
- `TO_NAME_ID` (NUMBER) **NOT NULL** – Name ID to whom the contract is sent.
- `SEND_TO` (VARCHAR2) **NOT NULL** – Name Type.
- `FROM_EMAIL` (VARCHAR2) – From E-Mail Address.
- `MODULE_ID` (NUMBER) – Report ID.
- `DESTINATION` (VARCHAR2) – Destination: PRINTER, EMAIL, FAX
- `ADDRESS_ID` (NUMBER) – Profile Address ID.
- `ADDRESS_LAST_STATUS` (VARCHAR2) – Address - Last Status: PENDING or SUCCEEDED
- `ADDRESS_LAST_ATTEMPTED` (DATE) – Address: Last Date/Time Attempted.
- `ADDRESS_SUCCESSFUL_TRIES` (NUMBER) – Address: Successful Tries.
- `FAX_ID` (NUMBER) – Profile Fax Number ID.
- `FAX_LAST_STATUS` (VARCHAR2) – Fax - Last Status: PENDING or SUCCEEDED
- `FAX_LAST_ATTEMPTED` (DATE) – Fax: Last Date/Time Attempted.
- `FAX_SUCCESSFUL_TRIES` (NUMBER) – Fax: Successful Tries.
- `EMAIL_ID` (NUMBER) – Profile Email ID.
- `EMAIL_LAST_STATUS` (VARCHAR2) – Email - Last Status: PENDING or SUCCEEDED
- `EMAIL_LAST_ATTEMPTED` (DATE) – Email: Last Date Attempted.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `FAILURE_REASON` (VARCHAR2) – Failure Reason
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `EMAIL_SUCCESSFUL_TRIES` (NUMBER) – Email: Successful Tries.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.CONTRACT_SEND.RESORT **constraint** OPERA.ALLOTMENT$HEADER.RESORT (confidence 0.9)
- OPERA.CONTRACT_SEND.ALLOTMENT_HEADER_ID **constraint** OPERA.ALLOTMENT$HEADER.ALLOTMENT_HEADER_ID (confidence 0.9)