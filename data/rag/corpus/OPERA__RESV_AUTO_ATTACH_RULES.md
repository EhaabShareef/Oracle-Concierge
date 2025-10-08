# OPERA.RESV_AUTO_ATTACH_RULES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property code for which rule is applicable.
- `RULE_CODE` (VARCHAR2) **NOT NULL** – Code for the rule.
- `TYPE` (VARCHAR2) **NOT NULL** – Type of rule. It also indicate what type entity gets attached to the reservation Valid values are PREFERENCE, PRODUCT, ITEM.
- `BASED_ON` (VARCHAR2) **NOT NULL** – Defines what the rule is based on, the type of condition which need to be satisfied in order to qualify for this rule. Valid values are MEMBERSHIP, RATE_CODE, REFERENCE, VIP.
- `MEMBERSHIP_TYPE` (VARCHAR2) – This column will be filled in Based_on value is MEMBERSHIP. Otherwise it will be empty.
- `MEMBERSHIP_LEVEL` (VARCHAR2) – This column will be filled in Based_on value is MEMBERSHIP. Otherwise it will be empty.
- `RATE_CODE` (VARCHAR2) – This column will be filled in Based_on value is RATE_CODE. Otherwise it will be empty.
- `PREFERENCE` (VARCHAR2) – This column will be filled in Based_on value is PREFERENCE. Otherwise it will be empty.
- `PREFERENCE_TYPE` (VARCHAR2) – This column will be filled in Based_on value is PREFERENCE. Otherwise it will be empty.
- `INACTIVE_DATE` (DATE) – Date when the rule is inactivated.
- `INSERT_USER` (NUMBER) **NOT NULL**
- `INSERT_DATE` (DATE) **NOT NULL**
- `UPDATE_USER` (NUMBER) **NOT NULL**
- `UPDATE_DATE` (DATE) **NOT NULL**
- `ROOM_CATEGORY` (VARCHAR2) – Room Category.
- `MIN_ADULTS` (NUMBER) – This column will be filled when Based_on value is MIN_ADULTS. Otherwise it will be empty.
- `MIN_CHILDREN` (NUMBER) – This column will be filled when Based_on value is MIN_CHILDREN. Otherwise it will be empty.
- `KEYWORD_TYPE` (VARCHAR2) – This column will be filled when Based_on value is KEYWORD_TYPE. Otherwise it will be empty.
- `VIP_STATUS` (VARCHAR2) – Stores the associated VIP Status when the BASE_ON value is 'VIP', otherwise it is empty.
- `ADVANCED_YN` (VARCHAR2) – Indicates if this rule uses advanced filter conditions
- `QUERY_ID` (NUMBER) – Links to MAIL_QUERY.QUERY_ID
- `CONVERTED_TO_ADVANCED_YN` (VARCHAR2) – Flag to indicate if the condition on this rule was automatically converted to an advanced expression.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESERVATION_PREFERENCES.RESORT **constraint** OPERA.RESV_AUTO_ATTACH_RULES.RESORT (confidence 0.9)
- OPERA.RESERVATION_PROMOTIONS.RESORT **constraint** OPERA.RESV_AUTO_ATTACH_RULES.RESORT (confidence 0.9)
- OPERA.RESERVATION_PROMOTIONS.BASED_ON_RULE **constraint** OPERA.RESV_AUTO_ATTACH_RULES.RULE_CODE (confidence 0.9)
- OPERA.RESERVATION_FEATURES.RESORT **constraint** OPERA.RESV_AUTO_ATTACH_RULES.RESORT (confidence 0.9)
- OPERA.RESERVATION_FEATURES.BASED_ON_RULE **constraint** OPERA.RESV_AUTO_ATTACH_RULES.RULE_CODE (confidence 0.9)
- OPERA.RESERVATION_PRODUCTS.RESORT **constraint** OPERA.RESV_AUTO_ATTACH_RULES.RESORT (confidence 0.9)
- OPERA.RESERVATION_PRODUCTS.BASED_ON_RULE **constraint** OPERA.RESV_AUTO_ATTACH_RULES.RULE_CODE (confidence 0.9)
- OPERA.RESERVATION_ITEMS.RESORT **constraint** OPERA.RESV_AUTO_ATTACH_RULES.RESORT (confidence 0.9)
- OPERA.RESERVATION_ITEMS.BASED_ON_RULE **constraint** OPERA.RESV_AUTO_ATTACH_RULES.RULE_CODE (confidence 0.9)
- OPERA.RESERVATION_SPECIAL_REQUESTS.RESORT **constraint** OPERA.RESV_AUTO_ATTACH_RULES.RESORT (confidence 0.9)
- OPERA.RESERVATION_SPECIAL_REQUESTS.BASED_ON_RULE **constraint** OPERA.RESV_AUTO_ATTACH_RULES.RULE_CODE (confidence 0.9)
- OPERA.RESV_AUTO_ATTACH_DET.RESORT **constraint** OPERA.RESV_AUTO_ATTACH_RULES.RESORT (confidence 0.9)
- OPERA.RESV_AUTO_ATTACH_DET.RULE_CODE **constraint** OPERA.RESV_AUTO_ATTACH_RULES.RULE_CODE (confidence 0.9)
- OPERA.RESERVATION_PREFERENCES.BASED_ON_RULE **constraint** OPERA.RESV_AUTO_ATTACH_RULES.RULE_CODE (confidence 0.9)