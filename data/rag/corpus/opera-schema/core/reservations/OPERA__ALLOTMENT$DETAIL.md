# OPERA.ALLOTMENT$DETAIL

## Columns
- `RATE_AMOUNT_4` (NUMBER) – 4  person rate
- `ALLOTMENT_DETAIL_ID` (NUMBER) **NOT NULL** – Allotment_detail_id -- Sequence generated column.
- `ALLOTMENT_HEADER_ID` (NUMBER) **NOT NULL** – Unique ID link for Allotment Header.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – This is the Room Type booked for this allotment.
- `SC_ROOM_CATEGORY` (VARCHAR2) – Sales & Catering Room Category that is linked to ROOM_CATEGORY
- `ALLOTMENT_DATE` (DATE) **NOT NULL** – Date of Allotment for which the specified room category is booked.
- `ROOM_CLASS` (VARCHAR2) – Room Class that this record corresponds to
- `TO_SELL` (NUMBER) – Allocated Rooms for this day/roomtype.
- `FORCASTED_TO_SELL` (NUMBER) – FORCASTED_TO_SELL inventory
- `ELASTIC` (NUMBER) – Not Used.
- `SOLD` (NUMBER) – Number of rooms picked up by reservations.
- `ELASTIC_SOLD` (NUMBER) – Not Used.
- `RELEASED` (NUMBER) – Number of rooms released by block cutoff
- `SHOULDER_YN` (VARCHAR2) – Indicates if this date is a shoulder date.
- `RATE_AMOUNT_1` (NUMBER) – 1 person rate
- `RATE_AMOUNT_2` (NUMBER) – 2 person rate
- `RATE_AMOUNT_3` (NUMBER) – 3  person rate
- `PHYSICAL_CONVERSION_FACTOR` (NUMBER) – Not Used.
- `CONTRACT` (NUMBER) – Number of rooms that are in "contracted" status in this business block  for the particular room type & date that this record corresponds to.
- `PROJECTED_OCC1` (NUMBER) – Projected number of rooms with Single occupancy  when the business block is in the Initial status ( not open for pickup yet ) for the particular room type & date that this record corresponds to.
- `PROJECTED_OCC2` (NUMBER) – Projected number of rooms with Double occupancy  when the business block is in the Initial status ( not open for pickup yet ) for the particular room type & date that this record corresponds to.
- `PROJECTED_OCC3` (NUMBER) – Projected number of rooms with Triple occupancy  when the business block is in the Initial status ( not open for pickup yet ) for the particular room type & date that this record corresponds to.
- `PROJECTED_OCC4` (NUMBER) – Projected number of rooms with Quadruple occupancy  when the business block is in the Initial status ( not open for pickup yet ) for the particular room type & date that this record corresponds to.
- `PICKUP_OCC1` (NUMBER) – Number of rooms with Single occupancy that are in "Picked Up" status in this business block  for the particular room type & date that this record corresponds to.
- `PICKUP_OCC2` (NUMBER) – Number of rooms with Double occupancy that are in "Picked Up" status in this business block  for the particular room type & date that this record corresponds to.
- `PICKUP_OCC3` (NUMBER) – Number of rooms with Triple occupancy that are in "Picked Up" status in this business block  for the particular room type & date that this record corresponds to.
- `PICKUP_OCC4` (NUMBER) – Number of rooms with Quadruple occupancy that are in "Picked Up" status in this business block  for the particular room type & date that this record corresponds to.
- `PICKUP_RATE1` (NUMBER) – Rate ( Amount ) to be used for rooms with Single occupancy in this business block  for the particular room type & date that this record corresponds to.
- `PICKUP_RATE2` (NUMBER) – Rate ( Amount ) to be used for rooms with Double occupancy in this business block  for the particular room type & date that this record corresponds to.
- `PICKUP_RATE3` (NUMBER) – Rate ( Amount ) to be used for rooms with Triple occupancy in this business block  for the particular room type & date that this record corresponds to.
- `PICKUP_RATE4` (NUMBER) – Rate ( Amount ) to be used for rooms with Quadruple occupancy in this business block  for the particular room type & date that this record corresponds to.
- `PICKUP_RATEAP` (NUMBER) – Rate ( Amount ) to be used for rooms with occupancy more than 4, in this business block  for the particular room type & date that this record corresponds to.
- `CONTRACT_OCC1` (NUMBER) – Number of rooms with Single occupancy that are in "contracted" status in this business block  for the particular room type & date that this record corresponds to.
- `CONTRACT_OCC2` (NUMBER) – Number of rooms with Double occupancy that are in "contracted" status in this business block  for the particular room type & date that this record corresponds to.
- `CONTRACT_OCC3` (NUMBER) – Number of rooms with Triple occupancy that are in "contracted" status in this business block  for the particular room type & date that this record corresponds to.
- `LAPTOP_CHANGE` (NUMBER) – Laptop change indicator
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `CUTOFF_DATE` (DATE) – Date when inventory left in the block will be cut-off.
- `RECORD_TYPE` (VARCHAR2) **NOT NULL** – Identifies the detail record for Allotted Rooms,Sell Limits, etc.
- `INVENTORY_DEDUCT` (NUMBER) – Stores either forecast_to_sell/to_sell/sold column depending on Record Type.
- `INVENTORY_DATE` (DATE) – Last date when column inventory_deduct was changed.
- `BOOKING_POSITION` (NUMBER) – Stores the Booking Position room pickup.
- `SUB_BLOCK_PICKUP` (NUMBER) – Number of rooms allotted by Sub-Allocations for the Master-Allocation.
- `MATERIALIZATION_AMNT` (NUMBER)
- `CHANGE_DATE` (DATE) – Contains the latest Business Date when changes have occured.
- `DML_SEQ_NO` (NUMBER) – Unique Identifier used internally by the system to identify the order in which records are affected in different tables within a single transaction.
- `RATE_AMOUNT_CHILD` (NUMBER) – Rate amount to be applied for children in this business block, for the room type and date that this record corresponds to ..
- `INVENTORY_CONTROL_MODE` (VARCHAR2) – Indicates how the inventory for this allotment date is controlled. Possible values: [K]eep in the block, Release to [M]aster, Release to [H]ouse.
- `DISCOUNT_AMT` (NUMBER) – Discount Amount.
- `DISCOUNT_PCT` (NUMBER) – Discount Percentage.
- `RATE_AMOUNT_AP` (NUMBER) – Additional person rate.
- `ACTION_ID` (NUMBER) – The action identification number of the last action that affected this record.
- `CONTRACT_OCC4` (NUMBER) – Number of rooms with Quadruple occupancy that are in "contracted" status in this business block  for the particular room type & date that this record corresponds to.
- `DISCOUNT_REASON_CODE` (VARCHAR2) – Discount Reason Code.
- `FIXED_RATE_YN` (VARCHAR2) – Allows the change of room block rate amounts when a rate code is attached to the business block.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ALLOTMENT$DETAIL.ALLOTMENT_HEADER_ID **constraint** OPERA.ALLOTMENT$HEADER.ALLOTMENT_HEADER_ID (confidence 0.9)
- OPERA.ALLOTMENT$DETAIL.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)
- OPERA.ALLOTMENT$DETAIL.RESORT **constraint** OPERA.ALLOTMENT$HEADER.RESORT (confidence 0.9)