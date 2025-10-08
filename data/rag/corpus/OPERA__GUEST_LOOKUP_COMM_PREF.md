# OPERA.GUEST_LOOKUP_COMM_PREF

## Columns
- `PHONE_NUMBER` (VARCHAR2) **NOT NULL** – Returned by Starwood.
- `TOPIC_ID` (NUMBER) **NOT NULL** – Returned by Starwood.
- `OPT_IN_YN` (VARCHAR2) **NOT NULL** – Indicates if the guest has opted into receiving text messages related to this topic.
- `CHAIN_CODE` (VARCHAR2) – Chain code.
- `LOOKUP_SEQ_ID` (NUMBER) **NOT NULL** – Links to GUEST$_LOOKUP.LOOKUP_SEQ_ID.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GUEST_LOOKUP_COMM_PREF.LOOKUP_SEQ_ID **constraint** OPERA.GUEST$_LOOKUP.LOOKUP_SEQ_ID (confidence 0.9)