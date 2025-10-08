# OPERA.MEMBERSHIP_AWARDS

## Columns
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL** – Membership type for which awards are defined.
- `AWARD_TYPE` (VARCHAR2) **NOT NULL** – The award type or Code.
- `MEMBERSHIP_LEVEL` (VARCHAR2)
- `BEGIN_DATE` (DATE)
- `END_DATE` (DATE)
- `AWARD_QUANTITY` (NUMBER) – Enter a number to indicate the number of awards to be given.
- `SHORT_DESCRIPTION` (VARCHAR2) – Short description to be shown in LOV.
- `LONG_DESCRIPTION` (VARCHAR2) – Detailed description and specification of the Award.
- `CANCEL_PENALTY_DAYS` (NUMBER) – Number days before arrival to apply penalty for cancellation.
- `CANCEL_PENALTY_CHARGE` (NUMBER) – Number points deducted is award is cancelled.
- `CANCEL_PENALTY_TYPE` (VARCHAR2)
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `AWARD_BASED_ON` (VARCHAR2) – Indicates if the Award is a Stay, Pkg Element or other.
- `ORDER_BY` (NUMBER)
- `POINTS_REQUIRED` (NUMBER)
- `AWARD_VALUE` (NUMBER)
- `MESSAGE_LINE1` (VARCHAR2) – Message for Other awards.
- `MESSAGE_LINE2` (VARCHAR2) – Message for Other awards.
- `MESSAGE_LINE3` (VARCHAR2) – Message for Other awards.
- `MESSAGE_LINE4` (VARCHAR2) – Message for Other awards.
- `DISPLAY_SET` (VARCHAR2) – Display set for other type of awards for export purpose.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `EXCHANGE_RATE_TYPE` (VARCHAR2) – Exchange rate type to be used.
- `MAX_PERCENT_ALLOWED` (NUMBER) – Max percent of total value to be allowed to convert money to points.
- `PTS_SCH_CODE` (VARCHAR2) – Code to identify schedule.
- `BILLING_GROUP` (VARCHAR2) – Billing group attached to membership awards setup.
- `CANCEL_POLICY_TYPE` (VARCHAR2) – Type of cancel policy.
- `NUMBER_OF_NIGHTS` (NUMBER) – Number of nights cancel policy is applicable.
- `FORCE_VERIFICATION_YN` (VARCHAR2) – Force verification whether Rate or Product for the Award is valid at reservation.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `AUTO_CONSUME_YN` (VARCHAR2) – Indicates if award consumtion is tracked  by the system. If value is Y then system keeps a track of availability of award after it is issued.
- `ROOM_CATEGORY_GRP_YN` (VARCHAR2) – Indicates if the membership award upgrade is based on room category (N) or room category group (Y).
- `IGNORE_FT_TRX_YN` (VARCHAR2) – This column identify that should we ignore Financial transactions in OPERA or not? Y -  Financial transaction is not required in OPERA while giving award as it may be recorded in some external system and only points accounting is done in OCIS.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MEMBERSHIP_AWARDS.MEMBERSHIP_TYPE **constraint** OPERA.MEMBERSHIP_TYPES.MEMBERSHIP_TYPE (confidence 0.9)
- OPERA.MEMBERSHIP_AWARDS.CHAIN_CODE **constraint** OPERA.MEMBERSHIP_TYPES.CHAIN_CODE (confidence 0.9)
- OPERA.MEMBERSHIP_AWARD_FIN_TRX.MEMBERSHIP_TYPE **constraint** OPERA.MEMBERSHIP_AWARDS.MEMBERSHIP_TYPE (confidence 0.9)
- OPERA.MEMBERSHIP_AWARD_FIN_TRX.AWARD_TYPE **constraint** OPERA.MEMBERSHIP_AWARDS.AWARD_TYPE (confidence 0.9)
- OPERA.MEMBERSHIP_AWARD_RATES.MEMBERSHIP_TYPE **constraint** OPERA.MEMBERSHIP_AWARDS.MEMBERSHIP_TYPE (confidence 0.9)
- OPERA.MEMBERSHIP_AWARD_RATES.AWARD_TYPE **constraint** OPERA.MEMBERSHIP_AWARDS.AWARD_TYPE (confidence 0.9)
- OPERA.MEMBERSHIP_AWARD_RATES.CHAIN_CODE **constraint** OPERA.MEMBERSHIP_AWARDS.CHAIN_CODE (confidence 0.9)
- OPERA.MEMBERSHIP_AWARD_PRODUCTS.MEMBERSHIP_TYPE **constraint** OPERA.MEMBERSHIP_AWARDS.MEMBERSHIP_TYPE (confidence 0.9)
- OPERA.MEMBERSHIP_AWARD_PRODUCTS.AWARD_TYPE **constraint** OPERA.MEMBERSHIP_AWARDS.AWARD_TYPE (confidence 0.9)
- OPERA.MEMBERSHIP_AWARD_PRODUCTS.CHAIN_CODE **constraint** OPERA.MEMBERSHIP_AWARDS.CHAIN_CODE (confidence 0.9)
- OPERA.MEMBERSHIP_AWARD_UPGRADES.MEMBERSHIP_TYPE **constraint** OPERA.MEMBERSHIP_AWARDS.MEMBERSHIP_TYPE (confidence 0.9)
- OPERA.MEMBERSHIP_AWARD_UPGRADES.AWARD_TYPE **constraint** OPERA.MEMBERSHIP_AWARDS.AWARD_TYPE (confidence 0.9)
- OPERA.MEMBERSHIP_AWARD_UPGRADES.CHAIN_CODE **constraint** OPERA.MEMBERSHIP_AWARDS.CHAIN_CODE (confidence 0.9)
- OPERA.MEMBERSHIP_ISSUED_AWARDS.MEMBERSHIP_TYPE **constraint** OPERA.MEMBERSHIP_AWARDS.MEMBERSHIP_TYPE (confidence 0.9)
- OPERA.MEMBERSHIP_ISSUED_AWARDS.AWARD_TYPE **constraint** OPERA.MEMBERSHIP_AWARDS.AWARD_TYPE (confidence 0.9)
- OPERA.MEMBERSHIP_ISSUED_AWARDS.CHAIN_CODE **constraint** OPERA.MEMBERSHIP_AWARDS.CHAIN_CODE (confidence 0.9)
- OPERA.MEMBERSHIP_AWARD_GRP_UPGRADES.MEMBERSHIP_TYPE **constraint** OPERA.MEMBERSHIP_AWARDS.MEMBERSHIP_TYPE (confidence 0.9)
- OPERA.MEMBERSHIP_AWARD_GRP_UPGRADES.AWARD_TYPE **constraint** OPERA.MEMBERSHIP_AWARDS.AWARD_TYPE (confidence 0.9)
- OPERA.MEMBERSHIP_AWARD_GRP_UPGRADES.CHAIN_CODE **constraint** OPERA.MEMBERSHIP_AWARDS.CHAIN_CODE (confidence 0.9)
- OPERA.MEMBERSHIP_AWARD_FIN_TRX.CHAIN_CODE **constraint** OPERA.MEMBERSHIP_AWARDS.CHAIN_CODE (confidence 0.9)