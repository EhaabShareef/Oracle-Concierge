# OPERA.APP_ADDON_LICENSES

## Columns
- `APPLICATION` (VARCHAR2) **NOT NULL** – Application for which license is (Opera PMS for PMS)
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `RESORT_NAME` (VARCHAR2) – Name of the resort
- `LIC_NAME` (VARCHAR2) – Name of the license
- `LIC_DESC` (VARCHAR2) – Description for the license
- `LIC_CODE` (VARCHAR2) – License Code
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `ACTIVE_YN` (VARCHAR2) – License is active or not
- `NO_OF_LAPTOPS` (NUMBER) – No. of laptops for S&C
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.APP_ADDON_LICENSES.RESORT **constraint** OPERA.INSTALLED_APP_LICENSES.RESORT (confidence 0.9)
- OPERA.APP_ADDON_LICENSES.CHAIN_CODE **constraint** OPERA.INSTALLED_APP_LICENSES.CHAIN_CODE (confidence 0.9)
- OPERA.APP_ADDON_LICENSES.APPLICATION **constraint** OPERA.INSTALLED_APP_LICENSES.APPLICATION (confidence 0.9)