# OPERA.NA_COURTESY_JRNL

## Columns
- `TOTAL_REVENUE` (NUMBER) – Total revenue sent in the data transfer.
- `RESORT` (VARCHAR2) **NOT NULL** – Property where this record belongs to.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Internal Reservation number
- `MEMBERSHIP_ID` (NUMBER) **NOT NULL** – Internal Membership number.
- `TRANSFER_DATE` (DATE) **NOT NULL** – Date the data was transferred.
- `TRANSFER_ID` (NUMBER) **NOT NULL** – Unique ID.
- `ACTION_TYPE` (VARCHAR2) – Type of Action.(DATA_TRANSFER / CARD_VERIFY)
- `STATUS_DESCRIPTION` (VARCHAR2) – Status Description.
- `PROCESSED_STATUS` (VARCHAR2) – Status of the transfer. OK->sucessful transfer. ERROR-> Not successful transfer TIMEOUT->Timeout
- `PROCESSED_DATE` (DATE) – Date of processing.
- `MACHINE` (VARCHAR2) – Terminal ID.
- `INSERT_DATE` (DATE) – Date the record was created.
- `INSERT_USER` (NUMBER) – User who created this record.
- `UPDATE_DATE` (DATE) – Date of last update.
- `UPDATE_USER` (NUMBER) – User who last updated this record.
- `RETRANSFER_YN` (VARCHAR2) – Indicates if Courtesy Card has been retransferred.

## Synonyms
- opera (weight 4.789999999999991)