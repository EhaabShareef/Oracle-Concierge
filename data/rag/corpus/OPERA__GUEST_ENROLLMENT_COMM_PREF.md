# OPERA.GUEST_ENROLLMENT_COMM_PREF

## Columns
- `ENROLLMENT_SEQ_ID` (NUMBER) **NOT NULL** – Links to GUEST$_ENROLLMENT.ENROLLMENT_SEQ_ID.
- `PHONE_NUMBER` (VARCHAR2) **NOT NULL** – Phone Number for the SPG Profile, entered in the enrollment screen.
- `TOPIC_ID` (NUMBER) **NOT NULL** – Returned by Starwood.
- `OPT_IN_YN` (VARCHAR2) **NOT NULL** – Indicates if the guest has opted into receiving text messages related to this topic.
- `CHAIN_CODE` (VARCHAR2) – Chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GUEST_ENROLLMENT_COMM_PREF.ENROLLMENT_SEQ_ID **constraint** OPERA.GUEST$_ENROLLMENT.ENROLLMENT_SEQ_ID (confidence 0.9)