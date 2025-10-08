# OPERA.IFC_CALL_HIST

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `ROW_ID` (NUMBER) **NOT NULL** – IFC_CTRL row_id.
- `ROOM_NUM` (VARCHAR2) – Guest room number.
- `LINE_NUM` (VARCHAR2) **NOT NULL** – Guest extension number.
- `TYPE` (VARCHAR2) **NOT NULL** – Line type.
- `REGISTER` (VARCHAR2) – Guest register number.
- `UNITS` (NUMBER) – Number of pulses for telephone number.
- `PRICE` (NUMBER) **NOT NULL** – Charge.
- `DC` (VARCHAR2) **NOT NULL** – Department code.
- `CASHIER` (VARCHAR2) – Cashier number.
- `TRUNK_ID` (VARCHAR2) – Trunk ID of the PBX.
- `GUEST_NAME` (VARCHAR2) – Name of guest making the call.
- `CALL_TIME` (DATE) – Date & time of the call.
- `DIALED_DIGITS` (VARCHAR2) – Dialed digits from vendor.
- `INSERT_DATE` (DATE) – Interface Posting Date
- `DURATION` (NUMBER) – Duration of the call in HHMISS format.
- `TRX_NO` (NUMBER) – Saves Transaction Number after Posting.
- `CHECK_NUM` (VARCHAR2) – Check Number.
- `SUPPLEMENT` (VARCHAR2) – Supplement field.
- `POST_DATE` (DATE) – Date + time the phone charge was posted.

## Synonyms
- opera (weight 4.789999999999991)