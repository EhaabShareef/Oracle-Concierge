# OPERA.APP_INDICATOR_HEADER

## Columns
- `DISPLAY_NAME` (VARCHAR2) – Display name for the code.
- `CAN_DELETE_YN` (VARCHAR2) – Can user delete it or not.
- `BGCOLOR` (VARCHAR2) – Default background color.
- `FGCOLOR` (VARCHAR2) – Default foreground color.
- `STATUS_LOV` (VARCHAR2)
- `INDCOLOR` (VARCHAR2)
- `ACTION` (VARCHAR2)
- `INDICATOR_TYPE` (VARCHAR2) **NOT NULL** – Type of indicator. Valid values are 'RESORT','TRACE'.
- `DESCRIPTION` (VARCHAR2) – Description about what the indicator shows.
- `INDICATOR_CODE` (VARCHAR2) **NOT NULL** – Code for the indicator.

## Synonyms
- opera (weight 4.789999999999991)