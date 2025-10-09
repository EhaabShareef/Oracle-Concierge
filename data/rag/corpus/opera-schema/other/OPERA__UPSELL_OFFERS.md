# OPERA.UPSELL_OFFERS

> Upsell offers generated on upsell availability request

## Columns
- `UPSELL_OFFER_ID` (NUMBER) **NOT NULL** – Internal identifier
- `UPSELL_AVL_REQ_ID` (NUMBER) **NOT NULL** – Internal identifier for the availability request
- `UPSELL_OFFER_DATE` (DATE) **NOT NULL** – Business Date at the time of the offer
- `TO_RATE_CODE` (VARCHAR2) – Rate Code provided in the availability request
- `FROM_ROOM_CATEGORY` (VARCHAR2) – Room Category to upsell from
- `TO_ROOM_CATEGORY` (VARCHAR2) – Room Category to upsell to
- `TO_ROOM_CATEGORY_LABEL` (VARCHAR2) – Room Type to upsell to
- `FIRST_NIGHT_AMT` (NUMBER) – Original first night amount
- `TOTAL_STAY_AMT` (NUMBER) – Original total stay amount
- `FIRST_NIGHT_UPSELL_AMT` (NUMBER) – First night upsell amount
- `TOTAL_UPSELL_MONEY_AMT` (NUMBER) – Total Stay upsell amount
- `TOTAL_RANKING_VALUE` (NUMBER) – Ranking value
- `RESORT` (VARCHAR2) – Property for which this offer was generated
- `RESV_NAME_ID` (NUMBER) – Reservation for which this upsell offer was generated
- `INSERT_USER` (NUMBER) – User who created the record
- `INSERT_DATE` (DATE) – Date the record was created
- `UPDATE_USER` (NUMBER) – Last user who modified the record
- `UPDATE_DATE` (DATE) – Last date the record was updated
- `ALLOTMENT_HEADER_ID` (NUMBER) – Allotment Header ID links to Business Block.
- `FIRST_NIGHT_UPSELL_CHARGE` (NUMBER) – Incremental Upsell charge for the first night.
- `TOTAL_UPSELL_CHARGE` (NUMBER) – Incremental Upsell charge for the whole stay.
- `UPSELL_RULE_ID` (NUMBER) – Internal id of the upsell rule generating this offer
- `UPSELL_OFFER_GROUP_ID` (NUMBER) – Internal ID that links all offers presented to the guest at the same time.

## Synonyms
- opera (weight 4.789999999999991)