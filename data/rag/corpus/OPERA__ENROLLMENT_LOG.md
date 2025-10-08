# OPERA.ENROLLMENT_LOG

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `NAME_ID` (NUMBER) **NOT NULL** – Name ID of the guest.
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL** – Membership Type.
- `RESV_NAME_ID` (NUMBER) – Stores the Reservation ID and is applicable if the enrollment is linked to a specific reservation.
- `ENROLLED_BY_USER_ID` (NUMBER) **NOT NULL** – Application User who enrolled the guest.
- `SUCCESS_YN` (VARCHAR2) – Indicates if the guest was successfully enrolled.
- `COMMENTS` (VARCHAR2) – Any text returned during enrollment response.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user who modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.

## Synonyms
- opera (weight 4.789999999999991)