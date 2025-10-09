# OPERA.GDS_CONV_RATE_CODES

## Columns
- `GDS_HOST` (VARCHAR2) **NOT NULL**
- `RESORT` (VARCHAR2) **NOT NULL**
- `RATE_CODE` (VARCHAR2) **NOT NULL**
- `BEGIN_DATE` (DATE) **NOT NULL**
- `END_DATE` (DATE) **NOT NULL**
- `GDS_RATE_CODE_NAME` (VARCHAR2) **NOT NULL**
- `GDS_RATE_DESCRIPTION` (VARCHAR2)
- `GDS_RATE_CATEGORY` (VARCHAR2)
- `GDS_RATE_LEVEL` (VARCHAR2)
- `GDS_RATE_CODE_ORDER` (NUMBER)
- `RATES_TO_GDS_YN` (VARCHAR2)
- `INSERT_DATE` (DATE) **NOT NULL**
- `INSERT_USER` (NUMBER) **NOT NULL**
- `UPDATE_DATE` (DATE) **NOT NULL**
- `UPDATE_USER` (NUMBER) **NOT NULL**
- `RATE_CREATE_YN` (VARCHAR2) **NOT NULL**
- `RATE_UPDATE_YN` (VARCHAR2) **NOT NULL**
- `RATE_UPDATE_DATE` (DATE)
- `ACTIVATE_YN` (VARCHAR2)
- `RP1` (VARCHAR2) – Rate Description Line 1
- `RP2` (VARCHAR2) – Rate Description Line 2
- `RP3` (VARCHAR2) – Rate Description Line 3
- `RPD` (VARCHAR2) – Rate Plan Description
- `PROMO_CODE` (VARCHAR2) – Identifier for a promotion
- `PUBLIC_YN` (VARCHAR2) – an internal Flag indicates rate needs to display in general availability or not.
- `BBAR_YN` (VARCHAR2) – rate code is bbar or not.
- `RATE_TIER` (NUMBER) – Rate tier.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `AVAILABILITY_UPDATE_YN` (VARCHAR2)
- `BLOCK_RATE_INDICATOR` (VARCHAR2) – Specifies whether the rate code is a rate code (N), block rate code (R) or block code (B).
- `GDS_RATE_CODE` (VARCHAR2) **NOT NULL**
- `GDS_RATE_SHORT_DESC` (VARCHAR2)
- `DISPLAY_REGIONAL_YN` (VARCHAR2) – Flag indicates rate needs to display in area availability or not.
- `RESV_PROMOTION_CODE` (VARCHAR2) – Promotion Code to indicate the rate code has a special offer and will be returned in availability response.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GDS_CONV_RATE_CODES.GDS_HOST **constraint** OPERA.GDS_CONV_RESORTS.GDS_HOST (confidence 0.9)
- OPERA.GDS_CONV_RATE_CODES.RESORT **constraint** OPERA.GDS_CONV_RESORTS.RESORT (confidence 0.9)