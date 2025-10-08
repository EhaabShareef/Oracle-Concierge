# OPERA.MEMBERSHIP_CUSTOM_TIER_RULES

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP Chain code.
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL** – Foreign key to memberships.
- `RULE_CODE` (VARCHAR2) **NOT NULL** – Primary key.
- `RULE_DESCRIPTION` (VARCHAR2) – Rule description.
- `NEXT_TIER_LEVEL_YN` (VARCHAR2) – Designates the rule to upgrade the member to the next tier level. Defaulted to Y.
- `UPG_MEMBER_LEVEL` (VARCHAR2) – Stores what level the member will be upgraded to.
- `MEMBER_LEVEL` (VARCHAR2) – Membership level to which this rule applies.
- `MIN_MEM_LEVEL_YN` (VARCHAR2) – If Y then all levels above the Membership Level selected will be considered for the rule.
- `RESORT` (VARCHAR2) – Property to which this rule applies.
- `RESORT_GROUP` (VARCHAR2) – Property group that includes the Property code(s) to which this rule applies.
- `ENROLL_CODE` (VARCHAR2) – The enrollment code to which this rule applies.
- `MEM_ENROLL_GROUP` (VARCHAR2) – Enrollment group that includes the enrollment code(s) to which this rule applies.
- `PROMOTION_CODE` (VARCHAR2) – Promotion code associated with this rule.
- `RATE_CODE` (VARCHAR2) – Rate code to which this rule applies.
- `RATE_GROUP` (VARCHAR2) – Rate group that includes the rate code(s) to which this rule applies.
- `RTC_YN` (VARCHAR2) – Y to calculate the membership upgrade based on the "room to charge" for the stay and not the actual room type in which the member stayed.
- `ROOM_LABEL` (VARCHAR2) – Room label for rule.
- `ROOM_CLASS` (VARCHAR2) – Room class for the rule.
- `CHANNEL` (VARCHAR2) – Reservation Channel for the rule.
- `MEM_PROFILE_REGION` (VARCHAR2) – Membership Region of profile primary address associated with this rule.
- `REVENUE_GROUP` (VARCHAR2) – Revenue group to evaluate for revenue rules.
- `INACTIVE_DATE` (DATE) – The date this record was marked as inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – The date this record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created this record.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified this record.
- `BEGIN_DATE` (DATE) – Period during which the guest must check in or check out in order for this rule to apply.
- `END_DATE` (DATE) – Defines the end of the period during which the guest must check in or check out in order for this rule to apply.
- `MINIMUM_REQUIRED` (NUMBER) – Specifies the minimum units needed.
- `MEM_ROOM_GROUP` (VARCHAR2) – Room group for the rule.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date this record was modified.
- `TRANSACTION_TYPE` (VARCHAR2) – Sets the transaction type this rule will be applied to (Resident or Non-Resident).
- `CALCULATION_RULE` (VARCHAR2) – Determines what criteria will award the upgrade: Stay - This rule is used to determine upgrade related to stays. Nights - This rule is used to determine upgrade related to nights stayed. Revenue - This rule is used to determine upgrade related to guest revenue. At least one revenue group must be configured in order to set up a revenue rule. If multiple revenue rules exist for one membership type, then the payment type will be applicable to all the revenue rules for the membership type.
- `ELIGIBLE_DATE` (VARCHAR2) – Indicates if the guest's arrival and/or departure must fall between the Begin Date and End Date. Options include: Arrival - The guest's arrival date must be between the Begin Date and End Date. Departure - The guest's departure date must be between the Begin Date and End Date. Any - Either the guest's arrival date or departure date must be between the Begin Date and End Date.Restricted - Both the guest's arrival date and departure date (that is, the whole stay) must be between the Begin Date and End Date.

## Synonyms
- opera (weight 4.789999999999991)