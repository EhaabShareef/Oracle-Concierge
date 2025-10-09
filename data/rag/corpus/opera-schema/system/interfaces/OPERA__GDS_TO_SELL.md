# OPERA.GDS_TO_SELL

> Inventory table for Channel to store rooms to sell number.

## Columns
- `LIMIT_ID` (NUMBER) **NOT NULL**
- `GDS_HOST` (VARCHAR2) **NOT NULL** – Channel Code.
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `GDS_ROOM_CATEGORY` (VARCHAR2) – Channel Room Category.
- `BEGIN_DATE` (DATE) **NOT NULL** – Start Date of the Record.
- `END_DATE` (DATE) – End Date of the Record.
- `DAY1` (VARCHAR2) **NOT NULL** – Day of the Week.
- `DAY2` (VARCHAR2) **NOT NULL** – Day of the Week.
- `DAY3` (VARCHAR2) **NOT NULL** – Day of the Week.
- `DAY4` (VARCHAR2) **NOT NULL** – Day of the Week.
- `DAY5` (VARCHAR2) **NOT NULL** – Day of the Week.
- `DAY6` (VARCHAR2) **NOT NULL** – Day of the Week.
- `DAY7` (VARCHAR2) **NOT NULL** – Day of the Week.
- `INSERT_USER` (NUMBER) **NOT NULL** – Opera User ID of the user who created the Record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date when record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – Opera User ID of the user who last modified the Record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date when record was last modified.
- `NO_ROOMS` (NUMBER) **NOT NULL** – Number of Rooms to Sell.

## Synonyms
- opera (weight 4.789999999999991)