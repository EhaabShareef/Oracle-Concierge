# OPERA.FIT_CONTRACT_RATE_DETAILS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `BEGIN_DATE` (DATE) **NOT NULL** – Begin Date of the Rate Details set.
- `END_DATE` (DATE) **NOT NULL** – End Date of the Rate Details set.
- `ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – Room Type for the Rate Details set.
- `CURRENCY_CODE` (VARCHAR2) **NOT NULL** – Currency Code for the Rate Amounts.
- `RATE_1` (NUMBER) – Rate Amount 1.
- `RATE_2` (NUMBER) – Rate Amount 2.
- `RATE_3` (NUMBER) – Rate Amount 3.
- `RATE_4` (NUMBER) – Rate Amount 4.
- `INSERT_DATE` (DATE) **NOT NULL** – The date this record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created this record.
- `RATE_AP` (NUMBER) – Additional person rate amount.
- `UPDATE_DATE` (DATE) – The date this record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified this record.
- `CONTRACT_ID` (NUMBER) **NOT NULL** – Contract ID.
- `RATE_SET_ID` (NUMBER) **NOT NULL** – Unique Sequence ID, PK.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.FIT_CONTRACT_RATE_DETAILS.CONTRACT_ID **constraint** OPERA.ALLOTMENT$HEADER.ALLOTMENT_HEADER_ID (confidence 0.9)
- OPERA.FIT_CONTRACT_RATE_DETAILS.RESORT **constraint** OPERA.ALLOTMENT$HEADER.RESORT (confidence 0.9)