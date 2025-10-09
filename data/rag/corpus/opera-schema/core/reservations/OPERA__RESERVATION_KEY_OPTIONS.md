# OPERA.RESERVATION_KEY_OPTIONS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Internal reservation number.
- `KEY_OPTION_ID` (NUMBER) **NOT NULL** – Internal ID.
- `COMMENTS` (VARCHAR2) – Comments.
- `INSERT_ACTION_INSTANCE_ID` (NUMBER) – Internal ID.
- `DML_SEQ_NO` (NUMBER) – Internal ID.
- `SOURCE` (VARCHAR2) – Internal.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESERVATION_KEY_OPTIONS.RESORT **constraint** OPERA.RESERVATION_NAME.RESORT (confidence 0.9)
- OPERA.RESERVATION_KEY_OPTIONS.RESV_NAME_ID **constraint** OPERA.RESERVATION_NAME.RESV_NAME_ID (confidence 0.9)