# OPERA.RESERVATION_COMM_PREF

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Internal reservation number.
- `PHONE_ID` (NUMBER) **NOT NULL** – Links to NAME_PHONE.PHONE_ID.
- `TOPIC_ID` (NUMBER) **NOT NULL** – Returned by Starwood.
- `OPT_IN_YN` (VARCHAR2) **NOT NULL** – Indicates if the guest has opted into receiving text messages related to this topic.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESERVATION_COMM_PREF.PHONE_ID **constraint** OPERA.NAME_PHONE.PHONE_ID (confidence 0.9)
- OPERA.RESERVATION_COMM_PREF.RESORT **constraint** OPERA.RESERVATION_NAME.RESORT (confidence 0.9)
- OPERA.RESERVATION_COMM_PREF.RESV_NAME_ID **constraint** OPERA.RESERVATION_NAME.RESV_NAME_ID (confidence 0.9)