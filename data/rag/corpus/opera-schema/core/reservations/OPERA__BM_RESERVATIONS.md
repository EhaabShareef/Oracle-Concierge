# OPERA.BM_RESERVATIONS

## Columns
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Information redundant to reservation_general_view.
- `NAME_ID` (NUMBER) **NOT NULL** – Information redundant to reservation_general_view.
- `CHAIN_CODE` (VARCHAR2) – Chain code from resort table.
- `RESORT` (VARCHAR2) **NOT NULL** – Information redundant to reservation_general_view.
- `CHANNEL_TYPE` (VARCHAR2) **NOT NULL** – Channel Type: ADS,GDS or WEB.
- `CHANNEL` (VARCHAR2) **NOT NULL** – Information redundant to reservation_general_view - res_insert_source.
- `BUSINESS_DATE_CREATED` (DATE) **NOT NULL** – Booking Date.
- `YEAR` (VARCHAR2) **NOT NULL** – Year of business_date_created.
- `RESV_INSERT_DATE` (DATE) – Insert_date from reservation_name table.
- `ARRIVAL` (DATE) **NOT NULL** – Information redundant to reservation_general_view.
- `DEPARTURE` (DATE) **NOT NULL** – Information redundant to reservation_general_view.
- `RATE_CODE` (VARCHAR2) – Information redundant to reservation_general_view.
- `ROOM_TYPE` (VARCHAR2) – Information redundant to reservation_general_view.
- `STATUS` (VARCHAR2) – Information redundant to reservation_general_view.
- `CONTRACT_ID` (NUMBER) **NOT NULL** – Link to bm_contracts,
- `SEQ` (NUMBER) **NOT NULL** – Link to bm_contract_elements (together with contract_id).
- `STATEMENT_ID` (NUMBER) – Link to bm_statements.
- `CHANNEL_TYPE_TRX_NO` (NUMBER) – Number of transactions for the account/channel type.
- `UNIT_PRICE` (NUMBER) – Price per transaction.
- `CURRENCY` (VARCHAR2) – Currency Code.
- `FIRST` (VARCHAR2) – Redundant info from name and name_address tables.
- `MIDDLE` (VARCHAR2) – Redundant info from name and name_address tables.
- `LAST` (VARCHAR2) – Redundant info from name and name_address tables.
- `CONFIRMATION_NO` (VARCHAR2) – Redundant info from reservation_general_view.
- `GUEST_NAME_ID` (NUMBER) – Link to name_view (name).
- `RANGE` (VARCHAR2) – Range of transactions counter applied.
- `INSERT_DATE` (DATE) **NOT NULL** – Insert date.
- `INSERT_USER` (NUMBER) **NOT NULL** – Insert user.
- `AR_NO` (VARCHAR2) – AR Number.
- `NO_OF_ROOMS` (NUMBER) – Number Of Rooms.
- `CHANNEL_TRX_NO` (NUMBER) – Number of transactions for the account/channel.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.BM_RESERVATIONS.CONTRACT_ID **constraint** OPERA.BM_CONTRACT_ELEMENTS.CONTRACT_ID (confidence 0.9)
- OPERA.BM_RESERVATIONS.SEQ **constraint** OPERA.BM_CONTRACT_ELEMENTS.SEQ (confidence 0.9)
- OPERA.BM_RESERVATIONS.NAME_ID **constraint** OPERA.BM_ACCOUNTS.NAME_ID (confidence 0.9)