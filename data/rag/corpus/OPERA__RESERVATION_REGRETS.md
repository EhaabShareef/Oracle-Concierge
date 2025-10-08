# OPERA.RESERVATION_REGRETS

## Columns
- `YM_CODE` (VARCHAR2) – Yield Market Code.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `RESERVATION_REGRET_ID` (NUMBER) **NOT NULL** – Internal
- `RESV_NAME_ID` (NUMBER) – Internal reservation number
- `NAME_ID` (NUMBER) – Internal profile number
- `ARRIVAL_DATE` (DATE) – Arrival date of the turnaway
- `NIGHTS` (NUMBER) – Number of nights
- `NO_OF_ROOMS` (NUMBER) – Number of rooms
- `MARKET_CODE` (VARCHAR2) – Market code on the turnaway
- `TURNAWAY_CODE` (VARCHAR2) **NOT NULL** – Turnaway code
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `RATE_CODE` (VARCHAR2)
- `ROOM_CATEGORY` (VARCHAR2)
- `COMMENTS` (VARCHAR2)
- `CALL_HEADER_ID` (NUMBER)
- `REQUEST_ID` (NUMBER)
- `COUNTRY` (VARCHAR2) – Country of the guest address.
- `REGION` (VARCHAR2) – Region the country belongs to.
- `ZIP_CODE` (VARCHAR2) – Postal code of the guest address.
- `CITY` (VARCHAR2) – City of the guest address.
- `DISTRICT` (VARCHAR2) – District the city or postal code belongs to.
- `STATE` (VARCHAR2) – State the city or postal code belongs to.
- `TRUNC_CREATED_DATE` (DATE) – The date of creation without day fraction
- `DEPARTURE_DATE` (DATE) – Departure date of the turnaway
- `RATE_AMOUNT` (NUMBER) – Rate amount of the selected rate code.
- `ADULTS` (NUMBER) – Number of Adults.
- `CHILDREN` (NUMBER) – Number of Children.
- `CHAIN_CODE` (VARCHAR2) – Chain code.
- `CUSTOMER_VALUE` (VARCHAR2) – Stores a customer value which is obtained from the remote host.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESERVATION_REGRETS.RESORT **constraint** OPERA.RESERVATION_NAME.RESORT (confidence 0.9)
- OPERA.RESERVATION_REGRETS.RESV_NAME_ID **constraint** OPERA.RESERVATION_NAME.RESV_NAME_ID (confidence 0.9)
- OPERA.RESERVATION_REGRETS.NAME_ID **constraint** OPERA.NAME.NAME_ID (confidence 0.9)