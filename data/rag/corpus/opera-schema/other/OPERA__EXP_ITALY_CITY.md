# OPERA.EXP_ITALY_CITY

> Italian cities, used for Italian country-specific exports. This is a global table, it contains only SID data.

## Columns
- `CITY_ID` (VARCHAR2) **NOT NULL** – City code.
- `CITY_NAME` (VARCHAR2) **NOT NULL** – City name in upper case.
- `PROVINCE` (VARCHAR2) **NOT NULL** – Province the city is in.
- `CITY_DISPLAY_NAME` (VARCHAR2) **NOT NULL** – City display name in mixed case.
- `PR_CODE` (VARCHAR2) – PR code.
- `VENETO_CODE` (VARCHAR2) – Code for use with Veneto statistics.
- `FIRENZE_CODE` (VARCHAR2) – Code for use with Firenze statistics.
- `ISTAT_CODE` (VARCHAR2) – Code for use with ISTAT statistics.
- `INACTIVATED` (VARCHAR2) – Indicates that this city code is no longer active.

## Synonyms
- opera (weight 4.789999999999991)