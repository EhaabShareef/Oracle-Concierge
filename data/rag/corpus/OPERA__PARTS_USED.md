# OPERA.PARTS_USED

## Columns
- `QTY` (NUMBER) **NOT NULL** – No. of parts used for this workorder
- `WO_NUMBER` (NUMBER) **NOT NULL** – Generated work_order number
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `PART_CODE` (VARCHAR2) **NOT NULL** – Code of the part used
- `PARTS_USED_SEQ_NO` (NUMBER) **NOT NULL** – Internal No.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UNIT_PRICE` (NUMBER) – Price of one qty of the  part used
- `USER_ID` (NUMBER) **NOT NULL** – Employee ID who created/update this record
- `PARTS_USED_DATE` (DATE) **NOT NULL** – Date when these parts were used
- `PARTS_COST` (NUMBER) – Total  cost of all the parts used for this workorder number

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.PARTS_USED.WO_NUMBER **constraint** OPERA.WORK_ORDERS.WO_NUMBER (confidence 0.9)
- OPERA.PARTS_USED.RESORT **constraint** OPERA.WORK_ORDERS.RESORT (confidence 0.9)
- OPERA.PARTS_USED.RESORT **constraint** OPERA.SPARE_PARTS.RESORT (confidence 0.9)
- OPERA.PARTS_USED.PART_CODE **constraint** OPERA.SPARE_PARTS.PART_CODE (confidence 0.9)