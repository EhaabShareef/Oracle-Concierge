# OPERA.CONTACT_STAT_DAILY

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `NAME_ID` (NUMBER) **NOT NULL** – The system-generated Internal numeric ID that corresponds to theContact for which the current record applies. Part of Primary Key.
- `ROOM_TYPE` (VARCHAR2) **NOT NULL** – The Room Category to which the current record applies. Part of Primary Key.
- `NO_OF_DEFINITIE_ROOMS` (NUMBER) – Number of Occupied rooms for the current record's key value.
- `NO_OF_GUESTS` (NUMBER) – Number of Guests ( Adults + Children ) for the current record's key value, excluding Canceled/No-Show Reservations.
- `TOTAL_ROOM_REVENUE` (NUMBER) – Total Room Revenue Amount for the current record's key value.
- `TOTAL_F_B_REVENUE` (NUMBER) – Total Food/Beverage Revenue Amount for the current record's key value.
- `TOTAL_PACKAGE_REVENUE` (NUMBER) – Total Revenue earned through Packages for the current record's key value.
- `TOTAL_PACKAGE_ROOM_REVENUE` (NUMBER) – Total Room Revenue earned through Packages for the current record's key value.
- `TOTAL_PACKAGE_F_B_REVENUE` (NUMBER) – Total Food/Beverage Revenue earned through Packages for the current record's key value.
- `TOTAL_PACKAGE_OTHER_REVENUE` (NUMBER) – Total  Revenue earned through Packages for the current record's key value, that cannot be categorized as Room/Food/Beverage revenue.
- `TOTAL_TAX` (NUMBER) – Total Tax amount for the current record's key value.
- `TOTAL_ROOM_TAX` (NUMBER) – Total Tax amount earned through Room Charges for the current record's key value.
- `TOTAL_F_B_TAX` (NUMBER) – Total Tax amount earned through Food/Beverage charges for the current record's key value.
- `TOTAL_OTHER_TAX` (NUMBER) – Total Tax amount earned through any charge other than Room/Food/Beverage charge for the current record's key value.
- `DAY_USE_ROOMS` (NUMBER) – Total number of rooms with Day-Use reservations for the current record's key value, excluding canceled/no-show reservations.
- `DAY_USE_PERSONS` (NUMBER) – Total number of persons ( Adults + Children ) with Day-Use reservations for the current record's key value, excluding Canceled/No-Show Reservations.
- `NO_SHOW_ROOMS` (NUMBER) – Total number of rooms for which the reserved guest did not show up on the arrival date for the current record's key value.
- `NO_SHOW_PERSONS` (NUMBER) – Total number of persons ( Adults + Children ) who did not show up on the arrival date for the current record's key value.
- `CANCEL_ROMMS` (NUMBER) – Total number of rooms for which the reservation was canceled by the guest for the current record's key value.
- `CRIBS` (NUMBER) – Number of cribs
- `EXTRA_BEDS` (NUMBER) – Number of extra beds
- `ALLOTMENT_HEADER_ID` (NUMBER) – Maximum value of the Block ID of all the reservations with the current record's key value.
- `NIGHTS` (NUMBER) – Total number of Nights considering all reservations with the current record's key value,  excluding No-Shows and Cancellations.
- `ARRIVALS` (NUMBER) – Total number of Arrivals ( Check-In of the day ) considering all reservations with the current record's key value, excluding No-Shows and Cancellations.
- `NO_OF_STAYS` (NUMBER) – Total number of Stays considering all reservations with the current record's key value, excluding No-Shows / Cancels.
- `TOTAL_NON_REVENUE` (NUMBER)
- `TOTAL_PACKAGE_NON_REVENUE` (NUMBER)
- `TOTAL_NON_REVENUE_TAX` (NUMBER)
- `RESERVATION_NIGHTS` (NUMBER) – Number of Room Nights
- `RESERVATION_ARRIVALS` (NUMBER) – Number of Arrivals
- `RESERVATION_NO_OF_STAYS` (NUMBER) – Number of Stays
- `DAY_USE_RESERVATIONS` (NUMBER) – Number of Day Use Reservations
- `CANCELLED_RESERVATIONS` (NUMBER) – Number of cancelled Reservations
- `NO_SHOW_RESERVATIONS` (NUMBER) – Number of No Show Reservations
- `BLOCK_YN` (VARCHAR2) – Determines if the record belongs to a block or individual reservation.
- `CENTRAL_CURRENCY_CODE` (VARCHAR2) – Central Currency Code used for currency conversion.
- `CENTRAL_EXCHANGE_RATE` (NUMBER) – Exchange Rate between Central and Property Currency.
- `MULTIPLE_OCCUPANCY` (NUMBER) – Number of Rooms occupied by more than one guest for the current record's key value.
- `TOTAL_REVENUE` (NUMBER) – Total Revenue Amount for the current record's key value.
- `SINGLE_OCCUPANCY` (NUMBER) – Number of Rooms occupied by one (and only one) guest for the current record's key value.
- `TOTAL_OTHER_REVENUE` (NUMBER) – Total of All Revenue for the current record's key value, that does not fall under Room/Food/Beverage category.
- `BUSINESS_DATE` (DATE) **NOT NULL** – The Business Date for which the current record applies. Part of Primary Key.

## Synonyms
- opera (weight 4.789999999999991)