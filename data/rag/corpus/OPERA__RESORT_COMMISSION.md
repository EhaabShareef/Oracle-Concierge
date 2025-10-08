# OPERA.RESORT_COMMISSION

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `COMMISSION_CODE` (VARCHAR2) **NOT NULL** – The unique identifier for this commission.  The primary key for this table.
- `DESCRIPTION` (VARCHAR2) – The description of this commission
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `VAT_AMOUNT` (NUMBER) – VAT amount for the commission
- `COMMISSION_CALC_RULE` (VARCHAR2) – Calculation rule for the commission
- `AMOUNT` (NUMBER) – Amount of the commission
- `PER_NIGHT` (VARCHAR2) – Commission is per night Y/N
- `PER_STAY` (VARCHAR2) – Commission is per stay Y/N
- `COMM_TYPE` (VARCHAR2) – Type of commission (reservation/revenue)
- `HOLD_PREPAID_YN` (VARCHAR2) – Commission marked as Hold if  transaction code DEFAULT_PREPAID_COMM used for payment.
- `HOLD_ALWAYS_YN` (VARCHAR2) – Commission marked as Hold automatically.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `SELL_SEQUENCE` (NUMBER) – Display sequence
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `COMMISSION_FLAT_PERCENTAGE` (VARCHAR2) – Commission percentage or flat commission
- `HOLD_AR_YN` (VARCHAR2) – Commission marked as Hold if transaction code AR_SETTLE_CODE used for payment.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT_COMMISSION_DETAIL.RESORT **constraint** OPERA.RESORT_COMMISSION.RESORT (confidence 0.9)
- OPERA.RESORT_COMMISSION_DETAIL.COMMISSION_CODE **constraint** OPERA.RESORT_COMMISSION.COMMISSION_CODE (confidence 0.9)
- OPERA.RESORT_COMMISSION_DETAIL_RES.RESORT **constraint** OPERA.RESORT_COMMISSION.RESORT (confidence 0.9)
- OPERA.RESORT_COMMISSION_DETAIL_RES.COMMISSION_CODE **constraint** OPERA.RESORT_COMMISSION.COMMISSION_CODE (confidence 0.9)