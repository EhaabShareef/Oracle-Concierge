# OPERA.MEMBERSHIP_POINTS_ACCRUED

## Columns
- `COST_PER_POINT` (NUMBER) – Cost per point.
- `MEMBERSHIP_TRX_ID` (NUMBER) **NOT NULL** – Foreign key to membership_transactions.
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL** – Membership type.
- `MEMBERSHIP_POINTS_SEQNO` (NUMBER) **NOT NULL** – Points to primary key.
- `POINTS` (NUMBER) **NOT NULL** – Points accumulated.
- `TYPE_OF_POINTS` (VARCHAR2) – Types of points earned (Loyalty, FF).
- `BILLING_GROUP` (VARCHAR2) – Billing group attached to points accrued by points rule while doing points calculation.
- `AW_BUCKET_QUANTITY` (NUMBER) – Number indicating what transaction total quantity should be evaluated for award bucket for this rule.
- `TIER_BUCKET_QUANTITY` (NUMBER) – Number indicating what transaction total quantity should be evaluated for tier bucket for this rule.
- `AW_POINTS` (NUMBER) – Filled in case of bucket rules where Award and Tier points can be computed same but implemented differently.
- `TIER_POINTS` (NUMBER) – Filled in case of bucket rules where Award and Tier points can be computed same but implemented differently.
- `RULE_GROUP` (VARCHAR2) – Rule group for which points were given.
- `CENTRAL_QUALIFIED_REVENUE` (NUMBER) – Indicates the amount of revenue that was qualified for the rule. This is only for information purpose only.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MEMBERSHIP_POINTS_ACCRUED.MEMBERSHIP_TRX_ID **constraint** OPERA.MEMBERSHIP_TRANSACTIONS.MEMBERSHIP_TRX_ID (confidence 0.9)