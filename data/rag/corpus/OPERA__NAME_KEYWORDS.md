# OPERA.NAME_KEYWORDS

## Columns
- `KEYWORD` (VARCHAR2) **NOT NULL** – The keyword to search on.
- `KEYWORD_SOUNDEX` (VARCHAR2) – The soundex of this keyword.
- `KEYWORD_TYPE` (VARCHAR2) **NOT NULL** – Derived value based on the Type of the profile for the Search purpose.
- `LAPTOP_CHANGE` (NUMBER) – Code to synchronize with Laptop.
- `UPDATE_ALLOWED_YN` (VARCHAR2) – Update allowed status.
- `INTERFACE_UPDATED_YN` (VARCHAR2) – Interface  update status
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.
- `NAME_ID` (NUMBER) **NOT NULL** – The name these keywords are derived from.

## Synonyms
- opera (weight 4.789999999999991)