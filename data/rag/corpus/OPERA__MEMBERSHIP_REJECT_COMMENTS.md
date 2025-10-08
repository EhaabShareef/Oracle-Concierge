# OPERA.MEMBERSHIP_REJECT_COMMENTS

## Columns
- `MEMBERSHIP_TRX_ID` (NUMBER) **NOT NULL** – Internal transaction number.
- `MEMBERSHIP_POINTS_SEQNO` (NUMBER) **NOT NULL** – Internal points sequence.
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL** – Membership type.
- `COMMENTS` (VARCHAR2) – Rejection comments.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MEMBERSHIP_REJECT_COMMENTS.MEMBERSHIP_TRX_ID **constraint** OPERA.MEMBERSHIP_TRANSACTIONS.MEMBERSHIP_TRX_ID (confidence 0.9)