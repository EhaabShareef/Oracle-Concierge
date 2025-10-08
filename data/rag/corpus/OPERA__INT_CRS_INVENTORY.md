# OPERA.INT_CRS_INVENTORY

> Table for CRS specific inventory.

## Columns
- `CRS_INVENTORY_SEQ` (NUMBER) **NOT NULL** – Unique key id from the sequence.
- `CRSID` (VARCHAR2) **NOT NULL** – CRS Id.
- `ROOM_TYPE` (VARCHAR2) – Room Type.
- `RATE_CODE` (VARCHAR2) – Rate Code.
- `BEGIN_DATE` (DATE) **NOT NULL** – Begin Date.
- `END_DATE` (DATE) **NOT NULL** – End Date.
- `INVENTORY` (NUMBER) **NOT NULL** – Alloted Inventory for the CRS.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The user that modified the record.
- `RESORT` (VARCHAR2) – Property used for CRS inventory.
- `RATE_CATEGORY` (VARCHAR2) – Rate Category rate code belongs to.
- `INVENTORY_UPPER_THRESHOLD` (NUMBER) – Identifies the Upper Threshold of the inventory allotted to the CRS (external system), used by OXI to start sending Room Type availability (RTAV) messages.
- `INCLUDE_SELL_LIMIT_YN` (VARCHAR2) – Identifies if the Sell Limit need to be included in the Allotted Inventory calculation.
- `INCLUDE_OOO_YN` (VARCHAR2) – Identifies if the Out Of Order need to be included in the Inventory Sold calculation.
- `INVENTORY_LOWER_THRESHOLD` (NUMBER) – Identifies the Lower Threshold of the inventory allotted to the CRS (external system), used by OXI to start sending Room Type availability (RTAV) messages.

## Synonyms
- opera (weight 4.789999999999991)