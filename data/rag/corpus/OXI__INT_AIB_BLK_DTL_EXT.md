# OXI.INT_AIB_BLK_DTL_EXT

> This table is Staging area for AIB External System Block details

## Columns
- `ALLOTMENT_DETAIL_ID` (NUMBER) – Not used.
- `ALLOTMENT_HEADER_ID` (NUMBER) – Not used.
- `RESORT` (VARCHAR2) **NOT NULL** – Opera resort code.
- `ALLOTMENT_CODE` (VARCHAR2) **NOT NULL** – Block code.
- `ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – Opera room type's room category id if a match is found.
- `ALLOTMENT_DATE` (DATE) **NOT NULL** – Block grid date.
- `TO_SELL` (NUMBER) – Authorized count in external system.
- `FORCASTED_TO_SELL` (NUMBER) – Not used.
- `PROJECTED_OCC1` (NUMBER) – Not used.
- `PROJECTED_OCC2` (NUMBER) – Not used.
- `PROJECTED_OCC3` (NUMBER) – Not used.
- `PROJECTED_OCC4` (NUMBER) – Not used.
- `PICKUP_OCC1` (NUMBER) – Not used.
- `PICKUP_OCC2` (NUMBER) – Not used.
- `PICKUP_OCC3` (NUMBER) – Not used.
- `PICKUP_OCC4` (NUMBER) – Not used.
- `RATE_AMOUNT1` (NUMBER) – Rate amount1 in external system currency.
- `RATE_AMOUNT2` (NUMBER) – Not used.
- `RATE_AMOUNT3` (NUMBER) – Not used.
- `RATE_AMOUNT4` (NUMBER) – Not used.
- `SOLD` (NUMBER) – Sold count in external system.
- `RELEASED` (NUMBER) – Not used.
- `LABEL` (VARCHAR2) – Opera room type's room category label if a match is found.
- `ACTION_ID` (NUMBER) – AIB process id.
- `CONTRACT` (NUMBER) – Contract count in external system.
- `UPDATE_DATE` (DATE) – Timestamp of the grid record in external system.
- `LABEL_EXT` (VARCHAR2) – Unconverted external room category label received in the message.

## Synonyms
- opera (weight 4.789999999999991)