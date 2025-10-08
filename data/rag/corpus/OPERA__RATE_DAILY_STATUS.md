# OPERA.RATE_DAILY_STATUS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `RATE_CODE` (VARCHAR2) **NOT NULL** – The rate code for which this record applies.
- `ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – The room category for which this record applies.
- `RATE_BEGIN_DATE` (DATE) **NOT NULL** – The date this record becomes valid for use in the system. User enterable.
- `S_STATUS` (VARCHAR2) **NOT NULL** – Stay status
- `S_MINLOS` (NUMBER) – Minimum length of 'Stay through" the specified date.
- `S_MAXLOS` (NUMBER) – Maximum length of stay through for the specified date.
- `S_HURDLE_YN` (VARCHAR2) – Not used
- `A_STATUS` (VARCHAR2) – Arrival status
- `A_MINLOS` (NUMBER) – Minimum length of stay when arriving on specified date
- `A_MAXLOS` (NUMBER) – Maximum length of Stay
- `D_STATUS` (VARCHAR2) – Departure status
- `BOOK_MIN_ADVANCE` (NUMBER) – Minumum number of days to book in advance
- `BOOK_MAX_ADVANCE` (NUMBER) – Maximum number of days to book in advance
- `AMOUNT_1` (NUMBER) **NOT NULL** – Amount for 1 adults
- `AMOUNT_2` (NUMBER) – Amount for 2 adults
- `AMOUNT_3` (NUMBER) – Amount for 3 adults
- `AMOUNT_4` (NUMBER) – Amount for 4 adults
- `AMOUNT_5` (NUMBER) – Amount for 5 adults
- `ADULT_CHARGE` (NUMBER) – The amount to charge per extra adult.
- `CHILDREN_CHARGE` (NUMBER) – The amount to charge for extra children.
- `PACKAGE_RATE_STAY_OVER` (NUMBER) – The amount to charge extra on every additional day of stay for a package that extends beyond the inc
- `PACKAGE_CHILDREN_STAY_OVER` (NUMBER) – The amount to charge per extra child on every additional day of stay for a package that extends beyo
- `PACKAGE_ADULT_STAY_OVER` (NUMBER) – The amount to charge per extra adult on every additional day of stay for a package that extends beyo
- `ROOM_COST` (NUMBER) – The cost to the hotel for this room.
- `CURRENCY_CODE` (VARCHAR2) – Currency code
- `ADDER` (NUMBER) – Add to rate if rate_calender_yn is 'Y'  in rate header
- `MULTIPLIER` (NUMBER) – Multiply the rate if rate_calender_yn is 'Y'  in rate header
- `INSERT_RATE_SET_ID` (NUMBER) **NOT NULL** – The user that inserted this record.
- `LOS1_YN` (VARCHAR2)
- `LOS2_YN` (VARCHAR2)
- `LOS3_YN` (VARCHAR2)
- `LOS4_YN` (VARCHAR2)
- `LOS5_YN` (VARCHAR2)
- `LOS6_YN` (VARCHAR2)
- `LOS7_YN` (VARCHAR2)
- `CHILD_CHARGE_1` (NUMBER)
- `CHILD_CHARGE_2` (NUMBER)
- `CHILD_CHARGE_3` (NUMBER)
- `MARKET_CODE` (VARCHAR2) – Market code
- `SOURCE_CODE` (VARCHAR2) – Source code
- `UPDATE_RATE_SET_ID` (NUMBER) **NOT NULL** – The user who last modified this record.

## Synonyms
- opera (weight 4.789999999999991)