# OPERA.INSTALLED_APP_LICENSES

## Columns
- `APPLICATION` (VARCHAR2) **NOT NULL** – Application for which license
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `RESORT_NAME` (VARCHAR2) – Name of the resort
- `NUMBER_ROOMS` (NUMBER) – Number of rooms for which license has been applied
- `EXPIRY_DATE` (DATE) – Expirty date of the license
- `LICENSE_CODE` (VARCHAR2) – License code
- `PRODUCT_CODE` (VARCHAR2) – Product code
- `NO_OF_CHAINS` (NUMBER) – No of chains for Multi-Property
- `ACTIVE_YN` (VARCHAR2) – Is the license active
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.APP_ADDON_LICENSES.RESORT **constraint** OPERA.INSTALLED_APP_LICENSES.RESORT (confidence 0.9)
- OPERA.APP_ADDON_LICENSES.CHAIN_CODE **constraint** OPERA.INSTALLED_APP_LICENSES.CHAIN_CODE (confidence 0.9)
- OPERA.INSTALLED_APP_LICENSES.APPLICATION **constraint** OPERA.INSTALLED_APP.APPLICATION (confidence 0.9)
- OPERA.APP_ADDON_LICENSES.APPLICATION **constraint** OPERA.INSTALLED_APP_LICENSES.APPLICATION (confidence 0.9)