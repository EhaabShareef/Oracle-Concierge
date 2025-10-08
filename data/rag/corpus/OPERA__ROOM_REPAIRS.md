# OPERA.ROOM_REPAIRS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ROOM` (VARCHAR2) **NOT NULL** – The room which is under repair.
- `SEQ` (NUMBER) **NOT NULL** – Unique sequence to determine the repair record.
- `END_DATE` (DATE) **NOT NULL** – Date indicating end of repairs
- `COMPLETED_DATE` (DATE) – Date when repair was completed
- `RETURN_STATUS` (VARCHAR2) **NOT NULL** – The status the Room should be returned as.
- `REPAIR_REMARKS` (VARCHAR2) – Special remarks for the repair or reason for repair.
- `CALCULATE_ROTATION_YN` (VARCHAR2) – Flag to override "Out of Order/Service" rotation configuration for OVOS while calculating rotation points.
- `REASON_CODE` (VARCHAR2) **NOT NULL** – Reason for putting rooms into OO/OS.
- `BEGIN_DATE` (DATE) **NOT NULL** – Start date for locking room from selling
- `REPAIR_TYPE` (VARCHAR2) **NOT NULL** – Indicates the source of repairs.Eg HK etc (Yet to define new values)
- `ROOM_STATUS` (VARCHAR2) **NOT NULL** – Room Status can be OO [Out of Order], OS [Out of Service], CW [Closed for Web]

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ROOM_REPAIRS.RESORT **constraint** OPERA.RESORT_ROOM_STATUS_REASON.RESORT (confidence 0.9)
- OPERA.ROOM_REPAIRS.REASON_CODE **constraint** OPERA.RESORT_ROOM_STATUS_REASON.REASON_CODE (confidence 0.9)