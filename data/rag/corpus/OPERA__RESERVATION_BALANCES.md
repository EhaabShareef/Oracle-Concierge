# OPERA.RESERVATION_BALANCES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `RESV_STATUS` (VARCHAR2) **NOT NULL** – Status of the reservation. e.g CHECKED OUT.
- `DEP_LED_BALANCE` (NUMBER) – Balance of the Deposit Ledger, for the reservation that this record applies to.
- `PACK_LED_BALANCE` (NUMBER) – Balance of the Package Ledger, for the reservation that this record applies to.
- `GUEST_LED_BALANCE` (NUMBER) – Balance of the Guest Ledger, for the reservation that this record applies to.
- `LAST_UPDATE_DATE` (DATE) – The Latest Business Date that this record was inserted/updated by the night-audit procedure that refreshes this table.
- `COMP_WIN_BALANCE` (NUMBER) – Balance of the Comp windows for the reservation that this record applies to.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Part of Primary Key. The Internal-Reservation-Identification-Number that this record applies to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESERVATION_BALANCES.RESORT **constraint** OPERA.RESERVATION_NAME.RESORT (confidence 0.9)
- OPERA.RESERVATION_BALANCES.RESV_NAME_ID **constraint** OPERA.RESERVATION_NAME.RESV_NAME_ID (confidence 0.9)