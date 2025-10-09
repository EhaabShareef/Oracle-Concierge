# OPERA.BOOKING_STATUS_CHANGES

## Columns
- `ACTION_ID` (NUMBER) **NOT NULL** – System generated number that identifies that last transaction that affected this record.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ALLOTMENT_HEADER_ID` (NUMBER) **NOT NULL** – System generated Unique ID for every Business Block.
- `PRIOR_STATUS` (VARCHAR2) – Old value of the booking status
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `LAPTOP_CHANGE` (NUMBER) – Laptop change indicator
- `NET_ROOM_REVENUE` (NUMBER) – Net Room Revenue.
- `NET_FB_REVENUE` (NUMBER) – Net Food & Beverage Revenue.
- `NET_OTHER_REVENUE` (NUMBER) – Net Other Revenue.
- `NET_NON_REVENUE` (NUMBER) – Net Non Revenue.
- `TAX_ROOM_REVENUE` (NUMBER) – Tax Amount for Room Revenue.
- `TAX_FB_REVENUE` (NUMBER) – Tax Amount for Food & Beverage Revenue.
- `TAX_OTHER_REVENUE` (NUMBER) – Tax Amount for Other Revenue.
- `TAX_NON_REVENUE` (NUMBER) – Tax Amount for Non-Revenue.
- `BI_BEVERAGE_REV` (NUMBER) – Stores the total catering revenue for the block as of the status change date(for the revenue types stored in REV_GROUP_CODE column for code BI_REV_TYPE2 in SC_BI_REVENUE_GROUPS table.
- `BI_FOOD_REV` (NUMBER) – Stores the total catering revenue for the block as of the status change date(for the revenue types stored in REV_GROUP_CODE column for code BI_REV_TYPE3 in SC_BI_REVENUE_GROUPS table.
- `BI_OTHER_REV` (NUMBER) – Stores the total catering revenue for the block as of the status change date(for the revenue types stored in REV_GROUP_CODE column for code BI_REV_TYPE4 in SC_BI_REVENUE_GROUPS table.
- `BI_RENTAL_REV` (NUMBER) – Stores the total catering revenue for the block as of the status change date(for the revenue types stored in REV_GROUP_CODE column for code BI_REV_TYPE5 in SC_BI_REVENUE_GROUPS table.
- `BI_GROUP_REV1` (NUMBER) – Stores the total catering revenue for the block as of the status change date(for the revenue types stored in REV_GROUP_CODE column for code BI_REV_GROUP1 in SC_BI_REVENUE_GROUPS table
- `BI_GROUP_REV2` (NUMBER) – Stores the total catering revenue for the block as of the status change date(for the revenue types stored in REV_GROUP_CODE column for code BI_REV_GROUP2 in SC_BI_REVENUE_GROUPS table
- `BI_GROUP_REV3` (NUMBER) – Stores the total catering revenue for the block as of the status change date(for the revenue types stored in REV_GROUP_CODE column for code BI_REV_GROUP3 in SC_BI_REVENUE_GROUPS table
- `BI_GROUP_REV4` (NUMBER) – Stores the total catering revenue for the block as of the status change date(for the revenue types stored in REV_GROUP_CODE column for code BI_REV_GROUP4 in SC_BI_REVENUE_GROUPS table
- `BI_GROUP_REV5` (NUMBER) – Stores the total catering revenue for the block as of the status change date(for the revenue types stored in REV_GROUP_CODE column for code BI_REV_GROUP5 in SC_BI_REVENUE_GROUPS table
- `CENTRAL_CURRENCY_CODE` (VARCHAR2) – Stores the central currency code for the purpose of currency conversion.
- `TOTAL_ROOMS` (NUMBER) – Total rooms in the business block
- `AVG_RATE` (NUMBER) – Average Rate for the business block
- `CURRENT_STATUS` (VARCHAR2) – New  value of booking status
- `BI_AUDIO_VISUAL_REV` (NUMBER) – Stores the total catering revenue for the block as of the status change date (for the revenue types stored in REV_GROUP_CODE column for code BI_REV_TYPE1 in SC_BI_REVENUE_GROUPS table.

## Synonyms
- opera (weight 4.789999999999991)