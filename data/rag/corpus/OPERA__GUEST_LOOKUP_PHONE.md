# OPERA.GUEST_LOOKUP_PHONE

## Columns
- `LOOKUP_SEQ_ID` (NUMBER) **NOT NULL** – Sequence ID from GUEST$_LOOKUP table.
- `PHONE_TYPE` (VARCHAR2) **NOT NULL** – Stores any valid phone type configured in OPERA.
- `PHONE_ROLE` (VARCHAR2) **NOT NULL** – Possible values are: PHONE / EMAIL
- `PHONE_NUMBER` (VARCHAR2) **NOT NULL** – Stores a Phone Number or Email Address
- `PRIMARY_YN` (VARCHAR2) – Indicates the primary telephone number for the guest.
- `ORDER_BY` (NUMBER) – Numeric display sequence for the phone number.
- `CHAIN_CODE` (VARCHAR2) – Chain code.
- `PHONE_COUNTRY_CODE` (VARCHAR2) – Country Code of the phone number.
- `COUNTRY_DIALING_CODE` (NUMBER) – Numeric dialing prefix, only applicable when PHONE_ROLE = PHONE
- `EMAIL_PREF_CODES` (VARCHAR2) – Comma separated list of codes, only applicable when PHONE_ROLE = EMAIL

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GUEST_LOOKUP_PHONE.LOOKUP_SEQ_ID **constraint** OPERA.GUEST$_LOOKUP.LOOKUP_SEQ_ID (confidence 0.9)