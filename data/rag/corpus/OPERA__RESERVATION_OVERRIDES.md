# OPERA.RESERVATION_OVERRIDES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property code of the reservation.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Internal Id of the reservation.
- `RESV_OVERRIDE_ID` (NUMBER) **NOT NULL** – Record ID (Primary Key).
- `OVERRIDE_TYPE` (VARCHAR2) **NOT NULL** – Type of Override.
- `OVERRIDE_DATE` (DATE) **NOT NULL** – Date of Override.
- `OVERRIDE_BY` (NUMBER) **NOT NULL** – User who override the criteria.
- `OVERRIDE_REASON` (VARCHAR2) – Override reason.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who inserted the record.
- `INSERT_DATE` (DATE) **NOT NULL** – Record insertion date.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who update the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Record updation Date.
- `USER_OVERRIDE_REASON_CODE` (VARCHAR2) – User defined code identifying the reason for overriding the restriction.
- `USER_OVERRIDE_REASON_DESC` (VARCHAR2) – User defined description identifying the reason for overriding the restriction.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESERVATION_OVERRIDES.RESORT **constraint** OPERA.RESERVATION_NAME.RESORT (confidence 0.9)
- OPERA.RESERVATION_OVERRIDES.RESV_NAME_ID **constraint** OPERA.RESERVATION_NAME.RESV_NAME_ID (confidence 0.9)