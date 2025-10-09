# OPERA.INT_CC_DEFAULTS

## Columns
- `INT_CC_DEF_SEQNO` (NUMBER) **NOT NULL** – Primary key. Generated from sequence.
- `INTERFACE_ID` (VARCHAR2) **NOT NULL** – Interface ID. References to int_interface_setup table.
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `CONVERSION_CODE` (VARCHAR2) **NOT NULL** – Conversion Code. References to int_conversion_codes.
- `DEFAULT_EXT_VALUE` (VARCHAR2) – Default value to be used for upload if explicit value is not set in int_conversion_codes table
- `GLOBAL_ACTIVE_YN` (VARCHAR2)
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `DEFAULT_PMS_VALUE` (VARCHAR2) – Default value to be used for download if explicit value is not set in int_conversion_codes table

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.INT_CC_DEFAULTS.INTERFACE_ID **constraint** OPERA.INT_INTERFACE_SETUP.INTERFACE_ID (confidence 0.9)
- OPERA.INT_CC_DEFAULTS.RESORT **constraint** OPERA.INT_INTERFACE_SETUP.PMS_RESORT (confidence 0.9)