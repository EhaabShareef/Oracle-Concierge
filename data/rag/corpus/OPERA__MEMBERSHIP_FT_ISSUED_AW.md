# OPERA.MEMBERSHIP_FT_ISSUED_AW

## Columns
- `TRX_NO` (NUMBER) **NOT NULL** – Link to FINANCIAL_TRANSACTIONS table with trx_no field.
- `AWARD_VOUCHER_NO` (VARCHAR2) **NOT NULL** – Reference to voucher no of membership award.
- `LOCAL_ISSUED_AWARD_ID` (NUMBER)
- `TOTAL_LOCAL_AMOUNT` (NUMBER) – Total amount on bill in local (PMS) currency. This column is for Information purpose only.
- `REDEEMED_LOCAL_AMOUNT` (NUMBER) – Redeemed amount for points on bill in local (PMS) currency. This column is for Information purpose only.
- `POINTS_REQUIRED` (NUMBER) – Points used against the award. This column is for Information purpose only.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)