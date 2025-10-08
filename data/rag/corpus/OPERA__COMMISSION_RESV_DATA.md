# OPERA.COMMISSION_RESV_DATA

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Indicates Reservation Unique ID
- `RESV_STATUS` (VARCHAR2) **NOT NULL** – Indicates Reservation Status
- `TRAVEL_AGENT_ID` (NUMBER) – TA ID if TA is attached to reservation.
- `ACTUAL_CHECK_OUT_DATE` (DATE) – Date of the guests checkout
- `SOURCE_ID` (NUMBER) – Source ID if Source is attached to Reservation.
- `COMMISSION_PAID` (NUMBER) – Travel Agent/Source Commission Paid  Y/N.
- `PAID_TA_YN` (VARCHAR2) – Travel Agent Paid  Y/N
- `PAID_SOURCE_YN` (VARCHAR2) – Source Paid  Y/N
- `PROCESSED_YN` (VARCHAR2) – Whether Reservation Processed to Pay  ?  Y/N
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.COMMISSION_RESV_DATA.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)