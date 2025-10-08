# OPERA.IFC$_KEYS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `RESV_NAME_ID` (NUMBER) – Reservation name ID.
- `TRACK1` (VARCHAR2) – IFC generated Track1.
- `TRACK2` (VARCHAR2) – Oracle Sequence type starting at 1000000000000000 (16 digits).
- `KEY_COUNT` (NUMBER) – Number of times a new T2 has been generated.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `TRACK3` (VARCHAR2) – Track3 information on the key.
- `KEY_IFC_ID` (NUMBER) – Interface row id of the key interface.
- `SV_IFC_ID` (NUMBER) – Interface row id of the linked stored value system.
- `NAME_ID` (NUMBER) – Guest name id
- `CARD_LASTNAME` (VARCHAR2) – Last name of the guest in case there is no guest name id
- `CARD_FIRSTNAME` (VARCHAR2) – First name of the guest in case there is no guest name id
- `NOPOST_YN` (VARCHAR2) – Flag to identify whether a guest can post into Opera using this key.
- `KEY_OPTIONS` (VARCHAR2) – Privileges available for this key
- `KEY_TYPE` (VARCHAR2) – Identifies whether this a NEW key or a Duplicate (DUP) key.
- `INACTIVE_YN` (VARCHAR2) – Y/N to decide whether a card is active or not
- `SV_YN` (VARCHAR2) – Identifies whether a key/card is a stored value account
- `EXPIRY_DATE` (DATE) – Guest departure date, used for deleting records from the table.
- `KEY_NUMBER` (NUMBER) – Sequential number for Keys.
- `ADULT_CHILD` (VARCHAR2) – Adult(A)/Child(C) identifier.
- `ORIG_CARD_LIMIT` (NUMBER) – stores the Original card limit.
- `CARD_BALANCE` (NUMBER) – Stores the remaining balance in the card.
- `MOBILE_REFID` (VARCHAR2) – Reference ID.
- `MOBILE_NUMBER` (VARCHAR2) – Mobile Number where the SMS would be sent with key code.
- `EMAIL` (VARCHAR2) – EMail Address.
- `STATUS` (VARCHAR2) – Stores the Certificate Status, possible values: REDEEMED or DECLINED.
- `START_DATE` (DATE) – Start date and time of key validity.
- `ADDITIONAL_ROOMS` (VARCHAR2) – List of comma separated additional rooms included in the key creation of reservation room.
- `IFC_ACCOUNT_ID` (NUMBER) **NOT NULL** – Unique ID of the Account.
- `IFC_ACCOUNT_LAST_4_DIGITS` (VARCHAR2) – Last 4 Digits of the the Account.
- `DISPLAY_YN` (VARCHAR2) – Restricts displaying the DLS key a regular account that is not linked to any stored value system

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.SV$_TRANSACTIONS.IFC_ACCOUNT_ID **constraint** OPERA.IFC$_KEYS.IFC_ACCOUNT_ID (confidence 0.9)