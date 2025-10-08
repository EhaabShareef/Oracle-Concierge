# OPERA.UPSELL_CONFIG

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property code
- `MAX_LOS` (NUMBER) – Maximum number of nights for an upsell reservation
- `MAX_UPSELL_OFFERS` (NUMBER) – Maximum number of Upsell Options presented to the user
- `PHISICAL_INVENTORY_YN` (VARCHAR2) – Use Physical inventory levels only
- `BLOCKS_ALLOWED_YN` (VARCHAR2) – Allow block reservations to be upsold
- `DISCOUNT_ALLOWED_YN` (VARCHAR2) – Allow discount reservations to be upsold
- `MULTI_RATE_ALLOWED_YN` (VARCHAR2) – Allow multi-rate reservations to be upsold
- `SHARES_ALLOWED_YN` (VARCHAR2) – Allow Share Reservations to be upsold
- `RANKING_MODE` (VARCHAR2) – Indicates the order utilized to rank offers
- `ROOM_STATUS` (VARCHAR2) – Required status for rooms to be available for upsell
- `TRX_CODE` (VARCHAR2) – Transaction code to post the upsell amount
- `FIXEDRATE_ALLOWED_YN` (VARCHAR2) – Indicates if upsell is allowed for a fixed rate reservation.

## Synonyms
- opera (weight 4.789999999999991)