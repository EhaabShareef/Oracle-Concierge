# OPERA.RESERVATION_CERTIFICATES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – The unique identifier that identifies the reservation.
- `CERTIFICATE_NUMBER` (VARCHAR2) **NOT NULL** – Reward Certificate Number.
- `MEMBERSHIP_CARD_NUMBER` (VARCHAR2) – Membership Card number that this certificate is issued against.
- `REWARD_CODE` (VARCHAR2) – Reward Code.
- `POINTS_COST` (NUMBER) – No. of points needed to redeem this certificate.
- `NUMBER_OF_NIGHTS` (NUMBER) – No. of nights that this certificate is valid for.
- `INSERT_DATE` (DATE) – The date this record was created.
- `INSERT_USER` (NUMBER) – The user who created this record.
- `UPDATE_DATE` (DATE) – The date this record was modified.
- `UPDATE_USER` (NUMBER) – The user who modified this record.

## Synonyms
- opera (weight 4.789999999999991)