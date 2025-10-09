# OPERA.GUEST_ENROLLMENT_PHONE

## Columns
- `ENROLLMENT_SEQ_ID` (NUMBER) **NOT NULL** – Sequence ID from GUEST$_ENROLLMENT table.
- `PHONE_TYPE` (VARCHAR2) **NOT NULL** – Stores any valid phone type configured in OPERA.
- `PHONE_ROLE` (VARCHAR2) **NOT NULL** – Possible values are: PHONE / EMAIL
- `PHONE_NUMBER` (VARCHAR2) **NOT NULL** – Stores a Phone Number or Email Address
- `COUNTRY_DIALING_CODE` (NUMBER) – Numeric dialing prefix, only applicable when PHONE_ROLE = PHONE
- `EMAIL_PREF_CODES` (VARCHAR2) – Comma separated list of codes, only applicable when PHONE_ROLE = EMAIL
- `PHONE_COUNTRY_CODE` (VARCHAR2) – Country Code of the phone number.
- `PRIMARY_YN` (VARCHAR2) – Indicates the primary telephone number for the guest.
- `ORDER_BY` (NUMBER) – Numeric display sequence for the phone number.
- `CHAIN_CODE` (VARCHAR2) – Chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GUEST_ENROLLMENT_PHONE.ENROLLMENT_SEQ_ID **constraint** OPERA.GUEST$_ENROLLMENT.ENROLLMENT_SEQ_ID (confidence 0.9)