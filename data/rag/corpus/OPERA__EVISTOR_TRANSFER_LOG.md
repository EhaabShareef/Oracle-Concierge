# OPERA.EVISTOR_TRANSFER_LOG

## Columns
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Reservation ID.
- `LAST_TRANSFER_DATE` (DATE) **NOT NULL** – Date last transferred to eVisitor Portal.
- `LAST_TRANSFER_SUCCESS_YN` (VARCHAR2) **NOT NULL** – Flag to indicate if the last transfer to eVisitor portal was successful.
- `LAST_FAIL_CODE` (VARCHAR2) – Last Fail Code.
- `LAST_FAIL_MESSAGE` (VARCHAR2) – Last Fail Message.
- `FAIL_COUNT` (NUMBER) – Number of fails.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belong to.
- `TRANSFER_TYPE` (VARCHAR2) **NOT NULL** – Transfer Type, possible values: I =Check In, O= Check Out, X = Cancel

## Synonyms
- opera (weight 4.789999999999991)