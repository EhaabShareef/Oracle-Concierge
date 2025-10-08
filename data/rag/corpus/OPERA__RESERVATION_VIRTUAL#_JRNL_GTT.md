# OPERA.RESERVATION_VIRTUAL#_JRNL_GTT

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `POOL#` (NUMBER) **NOT NULL** – The virtual pool number linked to the reservation name ID.
- `VIRTUAL#` (VARCHAR2) **NOT NULL** – The virtual number allocated to the reservation name ID.
- `USERNAME` (VARCHAR2) – User login name.
- `PASSWORD` (VARCHAR2) – Password returned from vendor.
- `SESSION_ID` (NUMBER) – User session ID.
- `ACTION` (VARCHAR2) **NOT NULL** – [U]pdate, [D]elete
- `ACTION_TS` (TIMESTAMP(6)) **NOT NULL** – Timestamp when the action occured.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – The reservation name ID for which the virtual number is allocated.

## Synonyms
- opera (weight 4.789999999999991)