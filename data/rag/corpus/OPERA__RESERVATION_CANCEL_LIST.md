# OPERA.RESERVATION_CANCEL_LIST

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Internal reservation name id which the record belongs to.
- `CANCEL_AFTER` (DATE) – Indicates the date that reservation will be auto cancelled on.
- `DEPOSIT_REQUIRED_YN` (VARCHAR2) – Indicates whether deposit is required or not.
- `STATUS` (VARCHAR2) **NOT NULL** – Status of the auto cancellation. Can be CANCEL,CANCELLED,NOT_REQUIRED,FAILED
- `PROCESSING_MSG` (VARCHAR2) – Processing message. Will be updated during the auto cancellation process.
- `CC_PENDING_DAYS` (NUMBER) – Indicates the number of days that auto mass cancellation will wait before cancelling reservation.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESERVATION_CANCEL_LIST.RESORT **constraint** OPERA.RESERVATION_NAME.RESORT (confidence 0.9)
- OPERA.RESERVATION_CANCEL_LIST.RESV_NAME_ID **constraint** OPERA.RESERVATION_NAME.RESV_NAME_ID (confidence 0.9)