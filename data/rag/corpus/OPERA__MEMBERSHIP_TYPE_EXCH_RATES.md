# OPERA.MEMBERSHIP_TYPE_EXCH_RATES

## Columns
- `EXCH_RATE_ID` (NUMBER) **NOT NULL** – Internal primary ID.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `PRIMARY_MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL** – Primary membership type.
- `FF_MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL** – Other membership type.
- `MIN_AW_TX_PTS` (NUMBER) – Minimum amount to points that can be transfered.
- `AW_POINTS_TX_BASE_BLOCK` (NUMBER) – Points transfered should be multiple of this value.
- `AW_PTS_TX_FRACTION_FLG` (VARCHAR2) – Fraction should be handled by this flag.  valid settings are (N) a)	Not Allowed : User will not be allowed to enter values which will result in fractions. (R) b)	Round : The result will be rounded on .5. so 1.5 will be 2 and 1.4 will be 1. (C) c)	Ceil :  1.5 = 2 and 1.4 = 2. (F) d)	Floor : 1.5 = 1 and 1.4 = 1
- `INSERT_DATE` (DATE) **NOT NULL** – Date record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `BILLING_GROUP` (VARCHAR2) – Billing group attached to exchange rate setup of transfer of points.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `AW_PTS_EXCH_RATE_SELL` (NUMBER) – Award points exchange rate between OCIS primary  membership type and frequent flyer membership type.  If 1 primary point = .25 FF points then this field will contain 0.25

## Synonyms
- opera (weight 4.789999999999991)