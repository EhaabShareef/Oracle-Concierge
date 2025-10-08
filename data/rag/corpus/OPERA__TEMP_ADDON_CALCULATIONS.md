# OPERA.TEMP_ADDON_CALCULATIONS

## Columns
- `DESCRIPTION` (VARCHAR2) – Description.
- `SESSION_ID` (NUMBER) – Session ID.
- `AMOUNT` (NUMBER) – Amount.
- `TRX_CODE` (VARCHAR2) – Transaction Code.
- `RESORT` (VARCHAR2) – The property that the record belongs to.
- `INCL_TAX_YN` (VARCHAR2) – Indicates if Tax is inclusive.
- `PKG_TRX_YN` (VARCHAR2) – Indicates if transaction code belongs to package or not.
- `PKG_TRX_CODE` (VARCHAR2) – Package transaction code.
- `PACKAGE_YN` (VARCHAR2) – Indicates if package is attached.
- `PKG_CODE` (VARCHAR2) – Package code.
- `TAX_PERCENT` (NUMBER) – The percentage amount for this generate.
- `BASE_AMOUNT` (NUMBER) – The base amount used for caclculation of generate.
- `GENERATE_TYPE` (VARCHAR2) – The type of generate. A=Amount, P=Percent, F=Formula.
- `GEN_TRX_CODE` (VARCHAR2) – The generate transaction code associated to the TRX_CODE for this record.

## Synonyms
- opera (weight 4.789999999999991)