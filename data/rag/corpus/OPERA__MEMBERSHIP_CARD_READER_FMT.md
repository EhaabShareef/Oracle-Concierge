# OPERA.MEMBERSHIP_CARD_READER_FMT

## Columns
- `START_POSITION` (NUMBER) – Field value start from this position.
- `END_POSITION` (NUMBER) – Field value end at this position.
- `START_PATTERN` (VARCHAR2) – Field value start from this pattern.
- `END_PATTERN` (VARCHAR2) – Field value end at this pattern.
- `START_SEARCH_POSITION` (NUMBER) – Search start from this position.
- `START_SEARCH_PATTERN` (VARCHAR2) – Search start from this pattern.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `FIELD_NAME` (VARCHAR2) **NOT NULL** – Field name to search for.
- `FORMAT_TYPE` (VARCHAR2) – Format type can be fixed or variable.
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL** – Membership Type of the card.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MEMBERSHIP_CARD_READER_FMT.MEMBERSHIP_TYPE **constraint** OPERA.MEMBERSHIP_TYPES.MEMBERSHIP_TYPE (confidence 0.9)
- OPERA.MEMBERSHIP_CARD_READER_FMT.CHAIN_CODE **constraint** OPERA.MEMBERSHIP_TYPES.CHAIN_CODE (confidence 0.9)