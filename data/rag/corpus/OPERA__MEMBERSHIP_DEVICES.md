# OPERA.MEMBERSHIP_DEVICES

> Transaction table.

## Columns
- `CHAIN_CODE` (VARCHAR2) – ASP Chain code.
- `USER_NOTE` (VARCHAR2)
- `PROCESSING_MESSAGE` (VARCHAR2)
- `DEVICE_ID` (NUMBER) **NOT NULL** – Internal id.
- `DEVICE_CODE` (VARCHAR2) **NOT NULL** – Device encoded string.
- `DEVICE_CODE_NUM` (NUMBER) **NOT NULL** – This is just a number of divices generated for this device code.
- `MEMBERSHIP_ID` (NUMBER) – Link to Memberships.
- `DEVICE_TYPE` (VARCHAR2) **NOT NULL** – Type of device.
- `INSERT_DATE` (DATE) **NOT NULL** – Date created.
- `INSERT_USER` (NUMBER) **NOT NULL** – User id who created.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date last update.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User id who last updated.
- `INACTIVE_DATE` (DATE) – Date device was inactivated. Not same as disabled.
- `MEMBERSHIP_CARD_NO` (VARCHAR2) – Membership card no for which the device was generated.
- `MEMBERSHIP_TYPE` (VARCHAR2) – Membership type of the membership card.

## Synonyms
- opera (weight 4.789999999999991)