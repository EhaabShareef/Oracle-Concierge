# OPERA.MEMBERSHIP_TRX_PROMOTIONS

## Columns
- `PROMOTION_TYPE` (VARCHAR2) **NOT NULL** – Type of promotion, possible values: 'PROFILE', 'RATE'.
- `MEMBERSHIP_TRX_LINK_ID` (NUMBER) **NOT NULL** – Links Stays, Stay projections and membership transactions to promotions.
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL** – Membership type for promotion.
- `RECORD_TYPE` (VARCHAR2) **NOT NULL** – Record Type for stay or stay projection, possible values: 'PROJECTED', 'STATISTICS'
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.
- `PROMOTION_CODE` (VARCHAR2) **NOT NULL** – Promotion code attached to the stay, stay projection or membership transaction.

## Synonyms
- opera (weight 4.789999999999991)