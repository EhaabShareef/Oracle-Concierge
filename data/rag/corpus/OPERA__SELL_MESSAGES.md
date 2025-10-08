# OPERA.SELL_MESSAGES

## Columns
- `SELL_ID` (NUMBER) **NOT NULL** – The primary key for this table.
- `BEGIN_DATE` (DATE) **NOT NULL** – The date this record becomes valid for use by the system.  User enterable.
- `END_DATE` (DATE) – The date this record becomes invalid for use by the system.  User enterable.
- `SELL_MESSAGE` (VARCHAR2) **NOT NULL** – The actual message to be displayed.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `ROOM_CATEGORY` (VARCHAR2) – The room category for which this sell message is valid.
- `RATE_CODE` (VARCHAR2) – The rate code for which this sell message is valid.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `ALLOTMENT_HEADER_ID` (NUMBER)
- `CHAIN_CODE` (VARCHAR2)
- `LANGUAGE_CODE` (VARCHAR2)
- `STICKY_YN` (VARCHAR2) – Stick the message on top of the screen without scrolling it.
- `ORDER_BY` (NUMBER) – Order the messages in the user defined order.
- `USED_IN_MODULE` (VARCHAR2) – This defines the module/screen where this sell message should be displayed.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.SELL_MESSAGES.RESORT **constraint** OPERA.RATE_HEADER.RESORT (confidence 0.9)
- OPERA.SELL_MESSAGES.RATE_CODE **constraint** OPERA.RATE_HEADER.RATE_CODE (confidence 0.9)