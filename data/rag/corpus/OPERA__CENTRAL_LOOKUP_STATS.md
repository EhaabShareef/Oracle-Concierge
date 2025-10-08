# OPERA.CENTRAL_LOOKUP_STATS

> Stores the Statistics of Central Lookup

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property name.
- `NAME_TYPE` (VARCHAR2) **NOT NULL** – Type of Profile.
- `PROFILE_COUNTER` (NUMBER) – Counter for Number of times a Lookup was performed.
- `LOOKUP_FAILED` (NUMBER) – Counter for Number of times the Lookup failed.
- `LOOKUP_SUCCESS` (NUMBER) – Counter for Number of times the Lookup was a success.
- `LOOKUP_ERROR` (NUMBER) – No of times error occured.
- `LOOKUP_DATE` (DATE) **NOT NULL** – Date on which a Central Looup was performed.

## Synonyms
- opera (weight 4.789999999999991)