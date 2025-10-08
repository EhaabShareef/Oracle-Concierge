# OPERA.BAR_RATES_TEMP

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `RATE_CODE` (VARCHAR2) **NOT NULL** – Rate code for this record.
- `ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – room category for this record.
- `FIRST_AMOUNT` (NUMBER) – First night amount for this rate code and room category combination.
- `TOTAL_AMOUNT` (NUMBER) – Total amount for this rate code and room category combination.
- `STATUS` (NUMBER) – availability/ restriction status for this rate code and room category combination.
- `FC_FIRST_AMOUNT` (NUMBER) – First night amount (in foreign currency) for this rate code and room category
combination.
- `GROUP_CODE` (VARCHAR2)
- `ADULT_CHARGE` (NUMBER) – Extra Adult charge  for this rate code and room category combination.
- `CHILDREN_CHARGE` (NUMBER) – Extra Child charge  for this rate code and room category combination.
- `PACKAGE_YN` (VARCHAR2) – Indicates if package is attached.
- `SAME_RATE_YN` (VARCHAR2) – Indicates if a rate amount had no changes during the period.

## Synonyms
- opera (weight 4.789999999999991)