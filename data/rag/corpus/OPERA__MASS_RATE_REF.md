# OPERA.MASS_RATE_REF

## Columns
- `MASS_RATE_REF_ID` (NUMBER) **NOT NULL** – Mass refresh rate id from seq_mass_rate_ref.
- `RESORT` (VARCHAR2) **NOT NULL** – Resort code.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Reservation internal reference.
- `ARRIVAL_DATE` (DATE) **NOT NULL** – Date of arrival.
- `NIGHTS` (NUMBER) **NOT NULL** – Number of nights in reservation.
- `ROOM_TYPE` (VARCHAR2) – Room type.
- `ROOMS` (NUMBER) **NOT NULL** – Number of rooms.
- `GUARANTEE_CODE` (VARCHAR2) – Guarantee code
- `RATE_CODE` (VARCHAR2) – Rate code.
- `DEPOSIT_RULE` (VARCHAR2) – Deposit rule applied.
- `DEPOSIT_PAID` (NUMBER) **NOT NULL** – Total deposit paid.
- `DEPOSIT_REQ` (NUMBER) **NOT NULL** – Total deposit required.
- `PREVIOUS_TOTAL` (NUMBER) **NOT NULL** – Total amount before rate refresh.
- `NEW_TOTAL` (NUMBER) **NOT NULL** – Total amount after rate refresh.
- `TAGGED_YN` (VARCHAR2) **NOT NULL** – Record selected for refresh (Y/N)
- `PROCESSED_YN` (VARCHAR2) **NOT NULL** – Record processed (Y/N)
- `CORRESP_TYPE` (VARCHAR2) – Type of correspondence sent if any
- `CORRESP_ADDRESS` (VARCHAR2) – Correspondence address used
- `CORRESP_STATUS` (VARCHAR2) – Correspondence status
- `ERR_CONDITION` (VARCHAR2) – Error preventing processing
- `INSERT_USER` (NUMBER) **NOT NULL** – User who inserted the record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date the record was inserted.
- `REFRESHED_NIGHTS` (NUMBER) **NOT NULL** – Number of nights with rates refreshed.

## Synonyms
- opera (weight 4.789999999999991)