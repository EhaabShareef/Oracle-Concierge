# OPERA.INT_RESORT_CONV_CODES

## Columns
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `INTERFACE_ID` (VARCHAR2) **NOT NULL** – Interface ID
- `CONVERSION_CODE` (VARCHAR2) **NOT NULL** – Name of the conversion code
- `ACTIVE_YN` (VARCHAR2)
- `GLOBAL_ACTIVE_YN` (VARCHAR2)
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `INT_CC_SEQNO` (NUMBER) **NOT NULL** – Primary key generated from sequence

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.INT_RESORT_CONV_CODES.RESORT **constraint** OPERA.INT_INTERFACE_SETUP.PMS_RESORT (confidence 0.9)
- OPERA.INT_RESORT_CONV_CODES.INTERFACE_ID **constraint** OPERA.INT_INTERFACE_SETUP.INTERFACE_ID (confidence 0.9)