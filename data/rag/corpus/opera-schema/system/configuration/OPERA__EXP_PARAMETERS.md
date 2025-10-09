# OPERA.EXP_PARAMETERS

## Columns
- `PARAM_CODE` (VARCHAR2) **NOT NULL** – Code for the parameter, must be unique within each EXP_FILE_ID.
- `PARAM_DESC` (VARCHAR2) – Description of the parameter.
- `PARAM_VALUE` (VARCHAR2) – Parameter Value.
- `RESORT` (VARCHAR2) – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.
- `EXP_FILE_ID` (NUMBER) **NOT NULL** – Primary ID of the EXP_FILE_HDR record to which this delivery parameter record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EXP_PARAMETERS.EXP_FILE_ID **constraint** OPERA.EXP_FILE_HDR.EXP_FILE_ID (confidence 0.9)