# OPERA.TEMP_DAILY_RATES_RECOMMD

> Temporary table to hold recommendations for daily rates.  Used by daily rates programmatic interface.

## Columns
- `RESORT` (VARCHAR2) – Property code.
- `RATE_CODE` (VARCHAR2) – Rate code.
- `ROOM_TYPE` (VARCHAR2) – Room Category Label
- `RATE_DATE` (DATE) – Date for which the rate is valid.
- `ONE_ADULT_RATE` (NUMBER) – Rate for one adult.
- `TWO_ADULTS_RATE` (NUMBER) – Rate for two adults.
- `EXTRA_ADULT_RATE` (NUMBER) – Additional amount for each extra adult.
- `EXTRA_CHILD_RATE` (NUMBER) – Additional amount for each extra child.
- `CHILD_CHARGE_1` (NUMBER) – Child charge for defined rate bucket 1.
- `CHILD_CHARGE_2` (NUMBER) – Child charge for defined rate bucket 2.
- `CHILD_CHARGE_3` (NUMBER) – Child charge for defined rate bucket 3.

## Synonyms
- opera (weight 4.789999999999991)