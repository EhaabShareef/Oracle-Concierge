# OPERA.OVOS_NOSHOW_EXTENSIONS

## Columns
- `NOSHOW_EXT_ID` (NUMBER) **NOT NULL** – Primary Key ID.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `BUSINESS_DATE` (DATE) **NOT NULL** – Business date when arrival date was moved.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Unique reservation ID.
- `ORIGINAL_BEGIN_DATE` (DATE) – Original Arrival date.
- `ACTION_INSTANCE_ID` (NUMBER) – Action ID from reservation_action table.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created this record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date this record was created.
- `TRUNC_BEGIN_DATE` (DATE) – Arrival Date with no time component.
- `TRUNC_END_DATE` (DATE) – Departure Date with no time component.
- `PAYMENT_METHOD` (VARCHAR2) – payment method to be used to pay for the reservation.
- `GUEST_NAME_ID` (NUMBER) – Guest profile ID from NAME table
- `GUARANTEE_CODE` (VARCHAR2) – Guarantee code for the guest's reservation.
- `ADULTS` (NUMBER) – Number of adults.
- `CHILDREN` (NUMBER) – Number of children.
- `GROUP_ID` (NUMBER) – Group profile ID from NAME table.
- `SOURCE_ID` (NUMBER) – Source profile ID from NAME table.
- `ORIGIN_OF_BOOKING` (VARCHAR2) – Origin/Source code.
- `MARKET_CODE` (VARCHAR2) – Business Segment.
- `RATE_CODE` (VARCHAR2) – Rate Code.
- `BLOCK_CODE` (VARCHAR2) – Block code attached to the reservation.
- `ROOM_CATEGORY` (VARCHAR2) – The room category that is booked for this reservation.
- `BOOKED_ROOM_CATEGORY` (VARCHAR2) – The Original Room category for this reservation.
- `NO_OF_ROOMS` (NUMBER) – Total number of rooms on the reservation.
- `ROOM` (VARCHAR2) – Room Number.
- `SHARED_YN` (VARCHAR2) – Indicates if  the reservation is shared or not.
- `CRIBS` (NUMBER) – Number of cribs.
- `EXTRA_BEDS` (NUMBER) – Number of extra beds.
- `PRIMARY_SHARE_YN` (VARCHAR2) – Indicates if  the reservation is a primary among the sharers.
- `ROOM_CLASS` (VARCHAR2) – Room Class.
- `CREDIT_CARD_ID` (NUMBER) – ID from NAME$_CREDIT_CARD table.
- `SHARING_PERSONS` (VARCHAR2) – Names of sharing persons.
- `PHYSICAL_QUANTITY` (NUMBER) – Physical quantity of rooms of the reservation.
- `COMPANY_ID` (NUMBER) – Company ID from NAME table.
- `TRAVEL_AGENT_ID` (NUMBER) – Travel Agent ID from NAME table.
- `SHARE_AMOUNT` (NUMBER) – The rate amount for the reservation date.
- `ALLOTMENT_HEADER_ID` (NUMBER) – ID of a block attached to the reservation.

## Synonyms
- opera (weight 4.789999999999991)