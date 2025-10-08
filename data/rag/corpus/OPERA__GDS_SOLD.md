# OPERA.GDS_SOLD

> Inventory table for Channel to store Sold rooms.

## Columns
- `GDS_HOST` (VARCHAR2) **NOT NULL** – Channel Code.
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `GDS_ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – Channel Room Category.
- `SOLD_DATE` (DATE) **NOT NULL** – Date the Reservation was made for given channel and room type.
- `NUMBER_SOLD` (NUMBER) **NOT NULL** – Total Room Sold.
- `INSERT_USER` (NUMBER) **NOT NULL** – Opera User ID of the user who created the Record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date when record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – Opera User ID of the user who last modified the Record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date when record was last modified.

## Synonyms
- opera (weight 4.789999999999991)