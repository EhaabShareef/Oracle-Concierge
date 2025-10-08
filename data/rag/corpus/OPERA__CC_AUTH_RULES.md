# OPERA.CC_AUTH_RULES

## Columns
- `AMOUNT` (NUMBER) – Rule Amount.
- `PERCENTAGE` (NUMBER) – Rule percentage.
- `ROOM_CATEGORY` (VARCHAR2) – Room Category.
- `ROOM_CLASS` (VARCHAR2) – Room Class.
- `RATE_CODE` (VARCHAR2) – Rate Code.
- `RATE_CATEGORY` (VARCHAR2) – Rate Category.
- `SOURCE_CODE` (VARCHAR2) – Source code for the authorization rule.
- `APPROVAL_AMOUNT_CALC_METHOD` (NUMBER) – Rule Number.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `GUARANTEE_CODE` (VARCHAR2) – Guarantee code for the authorization rule.
- `MAIN_WINDOW_YN` (VARCHAR2) – Indicates if this auth rule is for the main window (i.e. window 1). Default is Y i.e. Only if the flag is explicitly set to N does the rule apply to windows other than 1.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.CC_AUTH_RULES.RESORT **constraint** OPERA.RESORT_ROOM_CLASSES.RESORT (confidence 0.9)
- OPERA.CC_AUTH_RULES.ROOM_CLASS **constraint** OPERA.RESORT_ROOM_CLASSES.ROOM_CLASS (confidence 0.9)
- OPERA.CC_AUTH_RULES.RESORT **constraint** OPERA.RESORT$_ROOM_CATEGORY.RESORT (confidence 0.9)
- OPERA.CC_AUTH_RULES.RESORT **constraint** OPERA.RESORT_RATE_CATEGORY.RESORT (confidence 0.9)
- OPERA.CC_AUTH_RULES.RATE_CATEGORY **constraint** OPERA.RESORT_RATE_CATEGORY.RATE_CATEGORY (confidence 0.9)
- OPERA.CC_AUTH_RULES.RESORT **constraint** OPERA.RATE_HEADER.RESORT (confidence 0.9)
- OPERA.CC_AUTH_RULES.RATE_CODE **constraint** OPERA.RATE_HEADER.RATE_CODE (confidence 0.9)
- OPERA.CC_AUTH_RULES.ROOM_CATEGORY **constraint** OPERA.RESORT$_ROOM_CATEGORY.ROOM_CATEGORY (confidence 0.9)