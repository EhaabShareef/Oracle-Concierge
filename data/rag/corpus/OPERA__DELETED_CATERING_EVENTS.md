# OPERA.DELETED_CATERING_EVENTS

## Columns
- `RESORT` (VARCHAR2) – The property this record belongs to.
- `BOOK_ID` (NUMBER) – Business Block ID.
- `MASTER_EVENT_ID` (NUMBER) – Master Event ID.
- `BLOCKEND` (DATE) – Lastest End Date/Time.
- `BLOCKSTART` (DATE) – Earliest Start Date/Time.
- `START_DATE` (DATE) – Event Start Date/Time.
- `END_DATE` (DATE) – Event End Date/Time.
- `EV_RESORT` (VARCHAR2) – Event Property.
- `EVENT_ID` (NUMBER) – GEM_EVENT_SEQNO.
- `EVENT_LINK_ID` (NUMBER) – Linked Master Event ID.
- `EVENT_LINK_TYPE` (VARCHAR2) – Event link type like ALTERNATE will be stored.
- `EV_TYPE` (VARCHAR2) – Event Type.
- `MASTER_YN` (VARCHAR2) – Is this a Master Event ?
- `ATTENDEES` (NUMBER) – Number of Attendees.
- `GUARANTEED` (NUMBER) – Guaranteed Number of Attendees.
- `ACTUAL_ATTENDEES` (NUMBER) – Actual Attendees.
- `PKG_ACT_ATTENDEES` (NUMBER) – Actual number of attendees booked via package.
- `PKG_EXP_ATTENDEES` (NUMBER) – Expected number of attendees booked via package.
- `PKG_GUA_ATTENDEES` (NUMBER) – Guaranteed number of attendees booked via package.
- `PKG_ID` (NUMBER) – Package ID.
- `ROOM` (VARCHAR2) – Reserved Function Space.
- `ROOM_SETUP` (VARCHAR2) – Room Setup Code.
- `EV_STATUS` (VARCHAR2) – Event Status.
- `TURNTO_STATUS` (VARCHAR2) – Event Status when Room becomes available.
- `DELETED_DATE` (DATE) – Date when event was deleted.
- `DELETED_USER` (NUMBER) – User ID who deleted the event.
- `EXPORTED_DATE` (DATE) – Date when record was exported.
- `EV_NAME` (VARCHAR2) – Event Name.
- `DOORCARD` (VARCHAR2) – Doorcard Signage.
- `RENTAL_AMOUNT` (NUMBER) – The actual room rent for the rate code used for the space. From event$reservation.
- `DISCOUNT_PERCENTAGE` (NUMBER) – Discount Percentage for the space. From event$reservation.
- `PROBLEM_YN` (VARCHAR2) – Noisy Event.
- `DONT_MOVE_YN` (VARCHAR2) – Don't allow Room move.
- `SETUP_TIME` (NUMBER) – Setup Time in Minutes.
- `SETDOWN_TIME` (NUMBER) – Setdown Time in Minutes.
- `EXCLUDE_FROM_FORECAST_YN` (VARCHAR2) – If "Y", the event will excluded in any forecast report calculations.
- `UPDATE_USER` (NUMBER) – The user that modified the gem$event record for the last time.
- `STATUS_DATE_TIME` (DATE) – Date and time of last event Status Change.
- `GUID` (RAW) – Unique Row Identifier.
- `INSERT_USER` (NUMBER) – The user that created the gem$event record.
- `UPDATE_DATE` (DATE) – The date the gem$event record was modified for the last time.
- `SET_ATTENDEES` (NUMBER) – Used for the setup staff to know how many people to set the room for (water, pads, etc...) separate from the menu set.
- `INSERT_DATE` (DATE) – The date the gem$event record was created.

## Synonyms
- opera (weight 4.789999999999991)