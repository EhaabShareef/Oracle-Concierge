# OPERA.COUNTRY_LANGUAGES

## Columns
- `COUNTRY_CODE` (VARCHAR2) **NOT NULL** – Code Representing Country.
- `LANGUAGE_CODE` (VARCHAR2) **NOT NULL** – Code of mail language option for guest's country.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.COUNTRY_LANGUAGES.COUNTRY_CODE **constraint** OPERA.COUNTRY$.COUNTRY_CODE (confidence 0.9)
- OPERA.COUNTRY_LANGUAGES.CHAIN_CODE **constraint** OPERA.COUNTRY$.CHAIN_CODE (confidence 0.9)