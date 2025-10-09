# OPERA.ORS_RESV_NAME_AUDIT

## Columns
- `DML_SEQ_NO` (NUMBER) **NOT NULL** – DML Sequence number.
- `IUD_FLAG` (VARCHAR2) **NOT NULL** – Flag which shows I or U or C or R for INSERT/UPDATE/CANCEL/REINSTATE.
- `RESORT` (VARCHAR2) **NOT NULL** – Property name of the reservation.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Reservation Name ID of the reservation.
- `OLD_RESORT` (VARCHAR2) – Old property name the reservation.
- `NEW_RESORT` (VARCHAR2) – New property name the reservation.
- `OLD_CANCEL_DATE` (DATE) – Old cancellation date of the reservation.
- `NEW_CANCEL_DATE` (DATE) – New cancellation date of the reservation.
- `OLD_ROOMS` (NUMBER) – Old number of rooms of the reservation.
- `NEW_ROOMS` (NUMBER) – New number of rooms of the reservation.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `CONFIRMATION_NO` (VARCHAR2) – Confirmation number of the reservation.
- `OLD_RATE_CODE` (VARCHAR2) – Old rate code of the reservation.
- `NEW_RATE_CODE` (VARCHAR2) – New rate code of the reservation.
- `OLD_RATE` (NUMBER) – Old rate of the reservation.
- `NEW_RATE` (NUMBER) – New rate of the reservation.
- `SHARE_LABEL` (VARCHAR2) – Share label shows Y for the shared reservation.
- `OLD_ORIGIN_OF_BOOKING` (VARCHAR2) – Old origin of booking of the reservation.
- `NEW_ORIGIN_OF_BOOKING` (VARCHAR2) – New origin of booking of the reservation.
- `NEW_NIGHTS` (NUMBER) – New nights of the reservation.
- `ACTION_INSTANCE_ID` (NUMBER) **NOT NULL** – This identifies unique action happen to the reservation. User can link this column to Reservation_Action or Reservation_Name_Jrnl.
- `OLD_ARRIVAL` (DATE) – Old arrival date of the reservation.
- `NEW_ARRIVAL` (DATE) – New arrival date of the reservation.
- `OLD_NIGHTS` (NUMBER) – Old nights of the reservation.

## Synonyms
- opera (weight 4.789999999999991)