# OPERA.YIELD_CATEGORIES

> Maximum no of rooms user wants to transfer to lower yield categories. Null means all rooms.

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `YIELD_CATEGORY` (VARCHAR2) **NOT NULL** – Yield category code
- `DESCRIPTION` (VARCHAR2) – Description of the yield category
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `RANK` (NUMBER)
- `MIN_HURDLE` (NUMBER) – Deprecated with SCR# 215401.
- `REF_ROOM_CATEGORY` (VARCHAR2) – Default room category used for the Yield Category reference purpose.
- `REF_RATE_CODE` (VARCHAR2) – Default rate code used for the Yield Category reference purpose.
- `MAX_DEMAND_TRANSFER` (NUMBER) – Maximum no of rooms allowed to transfer to the lower ranked yield category during demand transfer process.
- `MIN_OCC_COST` (NUMBER) – Minimum cost of the room for the occupancy (Total of Housekeeping, checkout/checkin cost etc)
- `Y_WALK_COST` (NUMBER) – Walk cost for the guest having a yieldable booking.
- `NY_WALK_COST` (NUMBER) – Walk cost for the guest having a non-yieldable booking.
- `NUM_STEPS` (NUMBER) – The number of hurdle steps
- `DISPLAY_DEFAULT` (VARCHAR2) – The default yield category displaied in the screen
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `MAX_TRANSFER` (NUMBER) – Maximum no of rooms allowed to transfer to the lower ranked yield category during capacity transfer process.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ORMS_YIELD_CAT_DAILY.RESORT **constraint** OPERA.YIELD_CATEGORIES.RESORT (confidence 0.9)
- OPERA.ORMS_YIELD_CAT_DAILY.YIELD_CATEGORY **constraint** OPERA.YIELD_CATEGORIES.YIELD_CATEGORY (confidence 0.9)
- OPERA.RESORT$_ROOM_CATEGORY.RESORT **constraint** OPERA.YIELD_CATEGORIES.RESORT (confidence 0.9)
- OPERA.RESORT$_ROOM_CATEGORY.YIELD_CATEGORY **constraint** OPERA.YIELD_CATEGORIES.YIELD_CATEGORY (confidence 0.9)
- OPERA.ORMS_BOOKING_CLASS.RESORT **constraint** OPERA.YIELD_CATEGORIES.RESORT (confidence 0.9)
- OPERA.ORMS_BOOKING_CLASS.YIELD_CATEGORY **constraint** OPERA.YIELD_CATEGORIES.YIELD_CATEGORY (confidence 0.9)
- OPERA.ORMS_PRICE_SLICES.RESORT **constraint** OPERA.YIELD_CATEGORIES.RESORT (confidence 0.9)
- OPERA.ORMS_PRICE_SLICES.YIELD_CATEGORY **constraint** OPERA.YIELD_CATEGORIES.YIELD_CATEGORY (confidence 0.9)