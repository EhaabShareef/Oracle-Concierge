# OPERA.AWARDS

## Columns
- `AWARD_SEQ_ID` (NUMBER) **NOT NULL** – Unique Identifier for Award ID
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `AWARD_CODE` (VARCHAR2) **NOT NULL** – Award code.
- `MPCODE` (VARCHAR2) – Unique Identifier for Marketing Program
- `AWARD_DESC` (VARCHAR2) – Description of award
- `AWARD_QTY` (NUMBER) – Quantity of Award , example: 2 Dinners free
- `AWARD_MILES` (NUMBER) – Number of Miles required to redeem award
- `BEGIN_DATE` (DATE) – First Date award can be redeemed
- `END_DATE` (DATE) – Last Date award can be redeemed
- `NUMBER_REQUIRED_TYPE` (VARCHAR2) – Indicator whether the number is required and when it is required.
- `IS_PACKAGE` (VARCHAR2) – Indicates whether the award is a package or not can be Y or N
- `IS_UPGRADE` (VARCHAR2) – Indicates whether the award is an upgrade or not can be Y or N
- `IS_GIFT` (VARCHAR2) – Indicates if the certicate is a gifted certificate or not. Can be Y and N.
- `DEFAULT_YN` (VARCHAR2) – Indicates the default award code.
- `ORDER_BY` (NUMBER) – Display Sequence.
- `HOTEL_CATEGORY` (VARCHAR2) – Used for E-Certificates -Indicates the category for which the award type is valid.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.AWARDS.RESORT **constraint** OPERA.MARKETING_PROGRAMS.RESORT (confidence 0.9)
- OPERA.AWARDS.MPCODE **constraint** OPERA.MARKETING_PROGRAMS.MPCODE (confidence 0.9)
- OPERA.AWARD_RATE_CODES.AWARD_SEQ_ID **constraint** OPERA.AWARDS.AWARD_SEQ_ID (confidence 0.9)
- OPERA.AWARD_REQUESTS.RESORT **constraint** OPERA.AWARDS.RESORT (confidence 0.9)
- OPERA.AWARD_REQUESTS.AWARD_CODE **constraint** OPERA.AWARDS.AWARD_CODE (confidence 0.9)