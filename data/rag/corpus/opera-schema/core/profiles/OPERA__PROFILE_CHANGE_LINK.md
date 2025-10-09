# OPERA.PROFILE_CHANGE_LINK

## Columns
- `NAME_ID` (NUMBER) – Internal guest ID.
- `CHANGE_TYPE` (VARCHAR2) – Type of change: UPDATE or NEW.
- `CHANGE_DATE` (DATE) – The date of change.
- `MEMBERSHIP_ID` (NUMBER) – Loyalty membership ID attached to the guest.
- `AIRLINE_MEMBERSHIP_ID` (NUMBER) – Frequent Flyer membership ID attached to the guest.
- `BUSINESS_CREDIT_CARD_ID` (NUMBER) – Business Credit card ID used by the guest.
- `LEISURE_CREDIT_CARD_ID` (NUMBER) – Leisure Credit card ID used by the guest.
- `SGI_UPDATE_YN` (VARCHAR2) – Show the records that are inserted/updated from Marriott membership awards screen.
- `RESORT` (VARCHAR2) – Property where this change was made.
- `BUSINESS_DATE` (DATE) – Business date of the property.
- `CHANGE_USER` (NUMBER) – The user who made the change.
- `UPDATED_ITEMS` (VARCHAR2) – List of items that were updated: [PH] phones, [EM] email, [AD] address, [PR] preferences and [CR]  credit cards.

## Synonyms
- opera (weight 4.789999999999991)