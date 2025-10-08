# OPERA.GUEST_ENROLLMENT_ADDRESS

## Columns
- `ENROLLMENT_SEQ_ID` (NUMBER) **NOT NULL** – Sequence ID from GUEST$_ENROLLMENT table.
- `ADDRESS_TYPE` (VARCHAR2) **NOT NULL** – Valid values are HOME / BUSINESS
- `ADDRESS1` (VARCHAR2) – The first line of street address.
- `ADDRESS2` (VARCHAR2) – The second line of street address.
- `ADDRESS3` (VARCHAR2) – The third line of street address.
- `ADDRESS4` (VARCHAR2) – The fourth line of street address.
- `SPG_MAILINGS_YN` (VARCHAR2) – Primary Address used for mailings.
- `CHAIN_CODE` (VARCHAR2) – Chain code.
- `STATE` (VARCHAR2) – The state of this address.
- `COUNTRY` (VARCHAR2) – Country Code.
- `LANGUAGE_CODE` (VARCHAR2) **NOT NULL** – Language code configured as "Member Enrollment / Lookup Alt. Language"
- `CITY` (VARCHAR2) – The city for this address.
- `ZIP_CODE` (VARCHAR2) – The postal code for this address.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GUEST_ENROLLMENT_ADDRESS.ENROLLMENT_SEQ_ID **constraint** OPERA.GUEST$_ENROLLMENT.ENROLLMENT_SEQ_ID (confidence 0.9)