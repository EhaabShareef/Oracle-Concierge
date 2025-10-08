# OPERA.CHNL_CNV_PARAM_VALUES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `GDS_HOST` (VARCHAR2) **NOT NULL** – The channel that the record belongs to.
- `PARAMETER_NAME` (VARCHAR2) **NOT NULL** – Internal parameter Name.
- `PARAMETER_VALUE` (VARCHAR2) – Value for the parameter.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.CHNL_CNV_PARAM_VALUES.PARAMETER_NAME **constraint** OPERA.CHNL_CNV_PARAM_NAMES.PARAMETER_NAME (confidence 0.9)