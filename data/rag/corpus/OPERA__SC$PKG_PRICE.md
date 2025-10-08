# OPERA.SC$PKG_PRICE

## Columns
- `PKG_PRICE_ID` (NUMBER) **NOT NULL** – Package Price ID
- `PKG_LINK` (NUMBER) **NOT NULL** – Package ID
- `PRICE_CODE` (VARCHAR2) **NOT NULL** – Price Code
- `DESCRIPTION` (VARCHAR2) – Price Description
- `SELL_START` (DATE) – Selling Start Date
- `SELL_END` (DATE) – Selling End Date
- `BOOK_START` (DATE) – Booking Start Date
- `BOOK_END` (DATE) – Booking End Date
- `MARKET_CODE` (VARCHAR2) – Market Code
- `BOOKINGTYPE` (VARCHAR2) – Booking Type
- `ATTENDEES_MIN` (NUMBER) – Minimum Attendees
- `ATTENDEES_MAX` (NUMBER) – Maximum Attendees
- `FLAT_RATE_YN` (VARCHAR2) – Flat Rate ?
- `TOTAL_PRICE` (NUMBER) – Total Price
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `WEB_BOOKING_YN` (VARCHAR2) – Defines if web booking is allowed.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.SC$PKG_REVENUE.PKG_PRICE_LINK **constraint** OPERA.SC$PKG_PRICE.PKG_PRICE_ID (confidence 0.9)
- OPERA.SC$PKG_PRICE.PKG_LINK **constraint** OPERA.SC$PACKAGE.PKG_ID (confidence 0.9)