# OPERA.ALTERNATE_CHAINS

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The chain that owns the list of alternates.
- `ALTERNATE_CHAIN_CODE` (VARCHAR2) **NOT NULL** – The alternate for this chain.
- `END_DATE` (DATE) – The date this record is no longer active for use in the system.
- `DAY1` (VARCHAR2) – To flag the availability of the alternate chain on the first day of the week.
- `DAY2` (VARCHAR2) – To flag the availability of the alternate chain on the second day of the week.
- `DAY3` (VARCHAR2) – To flag the availability of the alternate chain on the third day of the week.
- `DAY4` (VARCHAR2) – To flag the availability of the alternate chain on the fourth day of the week.
- `DAY5` (VARCHAR2) – To flag the availability of the alternate chain on the fifth day of the week.
- `DAY7` (VARCHAR2) – To flag the availability of the alternate chain on the seventh day of the week.
- `CROSS_SELL` (VARCHAR2) – To flag the alternate to sell across chains.
- `BEGIN_DATE` (DATE) – The date this record becomes active for use in the system.
- `DAY6` (VARCHAR2) – To flag the availability of the alternate chain on the sixth day of the week.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ALTERNATE_CHAINS.CHAIN_CODE **constraint** OPERA.CHAIN_CODE.CHAIN_CODE (confidence 0.9)