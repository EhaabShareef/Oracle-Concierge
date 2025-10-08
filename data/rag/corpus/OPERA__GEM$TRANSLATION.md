# OPERA.GEM$TRANSLATION

## Columns
- `CODE_ID` (NUMBER) **NOT NULL** – Code ID
- `CODE_TYPE` (VARCHAR2) **NOT NULL** – Possible Values: CONTAINER, ITEMRATE, SERVING, RATE, SETUP
- `CODE` (VARCHAR2) **NOT NULL** – Translation Code
- `DESCRIPTION` (VARCHAR2) – Translation
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `DISPLAY_YN` (VARCHAR2)
- `ORDER_BY` (NUMBER)
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `WEB_BOOKING_YN` (VARCHAR2) – Defines if web booking is allowed.
- `WEB_SETUP` (NUMBER) – Setup Time for web bookings.
- `WEB_SETDOWN` (NUMBER) – Setdown Time for web bookings.
- `FULLDAY_YN` (VARCHAR2) – Specifies that the space is not available for this setup style for the entire day.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ROOM$RATES.RATECODE_ID **constraint** OPERA.GEM$TRANSLATION.CODE_ID (confidence 0.9)
- OPERA.ROOM$SETUP.SETUPCODE_ID **constraint** OPERA.GEM$TRANSLATION.CODE_ID (confidence 0.9)
- OPERA.GEM$MENUITEM.CONTAINER_ID **constraint** OPERA.GEM$TRANSLATION.CODE_ID (confidence 0.9)
- OPERA.GEM$MENU.SERVING_ID **constraint** OPERA.GEM$TRANSLATION.CODE_ID (confidence 0.9)