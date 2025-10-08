# OPERA.RATE_SEASON_TEMPLATE

## Columns
- `SELL_SEQUENCE` (NUMBER) – Display sequence
- `SEASON_CODE` (VARCHAR2) **NOT NULL** – Internal season code
- `DESCRIPTION` (VARCHAR2) – Description of the rate season
- `BEGIN_DATE` (DATE) **NOT NULL** – The day this record becomes valid for use by the system.
- `END_DATE` (DATE) – The day this record ceases to be valid for use by the system.
- `MULTIPLIER` (NUMBER) – Not used
- `ADDER` (NUMBER) – Not used
- `DISPLAY_COLOR` (VARCHAR2) – Identifies the seasons with different colors
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)