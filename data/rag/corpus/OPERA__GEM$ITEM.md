# OPERA.GEM$ITEM

## Columns
- `ITEMCLASS_ID` (NUMBER) **NOT NULL** – Itemclass ID
- `NAME` (VARCHAR2) – Item Name
- `DESCRIPTION` (VARCHAR2) – Item Description
- `ORDER_EXTERNAL_YN` (VARCHAR2) – Item is ordered externally
- `CRITICAL_YN` (VARCHAR2) – Critical Item, watch stock
- `QTY_IN_STOCK` (NUMBER) – Item Quantity in stock
- `SETUP_TIME` (NUMBER) – Setup Time in Minutes
- `SETDOWN_TIME` (NUMBER) – SetDown Time in Minutes
- `ARTICLE_NUMBER` (VARCHAR2) – Internal Article Number
- `REVENUE_TYPE` (VARCHAR2) **NOT NULL** – Revenue Type
- `COST` (NUMBER) – Item Cost
- `SHOWBEO_YN` (VARCHAR2) – Show Item on BEO
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `OBJECT_TYPE` (VARCHAR2)
- `AVAILABLE_FROM` (DATE) – Item available from this time.
- `AVAILABLE_TO` (DATE) – Item available until this time.
- `DAILY_INVENTORY_YN` (VARCHAR2) – Indicates if daily inventory is setup for this item.
- `DEFAULT_QTY` (NUMBER) – Defines the default quantity when booking the item.
- `MANDATORY_YN` (VARCHAR2) – This field identified that item is mandatory for booking or not?
- `SELL_SEPARATE` (VARCHAR2) – Indicates whether it could be sold separately
- `ITEM_POOL_ID` (NUMBER) – References the ITEM_POOL_ID from GEM$ITEM_POOL.
- `ORDER_BY` (NUMBER) – Display Sequence.
- `ACTIVITY_LINK_YN` (VARCHAR2) – Indicates whether an activity will be created for the item or not.
- `ACTIVITY_EXT_SYSTEM` (VARCHAR2) – Exterbal system for which the activity will be created.
- `ACTIVITY_STATUS_CODE` (VARCHAR2) – Initial activity status code when linked to an activity.
- `ACTIVITY_TYPE` (VARCHAR2) – Activity type that will be used when linked with an activity.
- `ACTIVITY_LOCATION_CODE` (VARCHAR2) – Location code of the activity that will be created when linked with an activity.
- `WEB_BOOKING_YN` (VARCHAR2) – Defines if web booking is allowed.
- `DEFAULT_DURATION` (NUMBER) – Defines the default duration when booking the item (in Days).
- `ALLOWED_OUTSIDE_STAY_YN` (VARCHAR2) – Can this item be held outside of the reservation stay dates ?
- `PROMPT_FIXED_CHARGES_YN` (VARCHAR2) – Should the Fixed Charges screen be automatically displayed when this item gets attached to a reservation ?
- `BRACELET_RULE_CODE` (VARCHAR2) – Links to RESORT_BRACELET_RULES.RULE_CODE.
- `DISPLAY_COLOR` (VARCHAR2) – Links to COLOR_DEFINITIONS.COLOR
- `WELCOME_OFFER_YN` (VARCHAR2) – Indicates that this item can be selected as part of a Welcome Offer.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ITEM_ID` (NUMBER) **NOT NULL** – Item ID
- `DISCOUNTABLE_YN` (VARCHAR2) – Specifies if a discount is allowed for this item. Depends on discountable_yn flag of GEM$ITEM_CLASS.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GEM$ITEM.ITEMCLASS_ID **constraint** OPERA.GEM$ITEM_CLASS.ITEMCLASS_ID (confidence 0.9)
- OPERA.GEM$ITEM_DAILY_INVENTORY.RESORT **constraint** OPERA.GEM$ITEM.RESORT (confidence 0.9)
- OPERA.GEM$ITEM_DAILY_INVENTORY.ITEM_ID **constraint** OPERA.GEM$ITEM.ITEM_ID (confidence 0.9)
- OPERA.GEM$ITEMGROUP_DETAILS.RESORT **constraint** OPERA.GEM$ITEM.RESORT (confidence 0.9)
- OPERA.GEM$ITEMGROUP_DETAILS.ITEM_ID **constraint** OPERA.GEM$ITEM.ITEM_ID (confidence 0.9)
- OPERA.GEM$ITEM_DEPARTMENT.ITEM_ID **constraint** OPERA.GEM$ITEM.ITEM_ID (confidence 0.9)
- OPERA.GEM$ITEM_DEPARTMENT.RESORT **constraint** OPERA.GEM$ITEM.RESORT (confidence 0.9)
- OPERA.GEM$ITEM_ATTRIBUTES.RESORT **constraint** OPERA.GEM$ITEM.RESORT (confidence 0.9)
- OPERA.GEM$ITEM_ATTRIBUTES.ITEM_ID **constraint** OPERA.GEM$ITEM.ITEM_ID (confidence 0.9)
- OPERA.GEM$ITEM_VENDOR.RESORT **constraint** OPERA.GEM$ITEM.RESORT (confidence 0.9)
- OPERA.GEM$ITEM_VENDOR.ITEM_ID **constraint** OPERA.GEM$ITEM.ITEM_ID (confidence 0.9)
- OPERA.GEM$ITEM_RATES.RESORT **constraint** OPERA.GEM$ITEM.RESORT (confidence 0.9)
- OPERA.GEM$ITEM_RATES.ITEM_ID **constraint** OPERA.GEM$ITEM.ITEM_ID (confidence 0.9)
- OPERA.ITEM$EVTYPE.RESORT **constraint** OPERA.GEM$ITEM.RESORT (confidence 0.9)
- OPERA.ITEM$EVTYPE.ITEM_ID **constraint** OPERA.GEM$ITEM.ITEM_ID (confidence 0.9)
- OPERA.ITEM$RESERVATION.ITEM_ID **constraint** OPERA.GEM$ITEM.ITEM_ID (confidence 0.9)
- OPERA.GEM$ITEM_TRANSLATION.RESORT **constraint** OPERA.GEM$ITEM.RESORT (confidence 0.9)
- OPERA.GEM$ITEM_TRANSLATION.ITEM_ID **constraint** OPERA.GEM$ITEM.ITEM_ID (confidence 0.9)
- OPERA.GEM$ITEM.ITEM_POOL_ID **constraint** OPERA.GEM$ITEM_POOL.ITEM_POOL_ID (confidence 0.9)
- OPERA.ITEM$RESERVATION.RESORT **constraint** OPERA.GEM$ITEM.RESORT (confidence 0.9)