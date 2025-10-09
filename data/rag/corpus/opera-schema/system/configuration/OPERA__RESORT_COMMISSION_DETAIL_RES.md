# OPERA.RESORT_COMMISSION_DETAIL_RES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `COMMISSION_CODE` (VARCHAR2) **NOT NULL** – The unique identifier for this commission.  The primary key for this table.
- `PER_NIGHT` (VARCHAR2) – Commission is per night Y/N
- `PER_STAY` (VARCHAR2) – Commission is per stay Y/N
- `AMOUNT` (NUMBER) – Amount of the commission
- `WKND_AMT` (NUMBER) – Weekend amount of the commission
- `COMM_FLAT_PERCENTAGE` (VARCHAR2) – Commission percentage or flat commission
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT_COMMISSION_DETAIL_RES.RESORT **constraint** OPERA.RESORT_COMMISSION.RESORT (confidence 0.9)
- OPERA.RESORT_COMMISSION_DETAIL_RES.COMMISSION_CODE **constraint** OPERA.RESORT_COMMISSION.COMMISSION_CODE (confidence 0.9)