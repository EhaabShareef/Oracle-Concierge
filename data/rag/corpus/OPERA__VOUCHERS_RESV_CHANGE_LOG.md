# OPERA.VOUCHERS_RESV_CHANGE_LOG

## Columns
- `CHANGED_DAYS` (NUMBER) **NOT NULL** – Number of extended stay days or reduced stay days.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Reservation Name ID for the reservation this record belongs to.
- `CHANGED_TYPE` (VARCHAR2) **NOT NULL** – Identifies if the reservation stay days are extended [EXTENDED] or reduced [REDUCED].
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.VOUCHERS_RESV_CHANGE_LOG.RESORT **constraint** OPERA.RESERVATION_NAME.RESORT (confidence 0.9)
- OPERA.VOUCHERS_RESV_CHANGE_LOG.RESV_NAME_ID **constraint** OPERA.RESERVATION_NAME.RESV_NAME_ID (confidence 0.9)