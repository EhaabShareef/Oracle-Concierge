# OPERA.TRX_CODE_DIVERSION_DETAILS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `GUID` (RAW) – Unique Row Identifier.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `DIVERSION_ID` (NUMBER) **NOT NULL** – Unique Id generated for the Diversion Instruction from trx$_code_diversions.
- `TRX_CODE` (VARCHAR2) **NOT NULL** – Transaction Code to be considered as part of the diversion instruction.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.TRX_CODE_DIVERSION_DETAILS.DIVERSION_ID **constraint** OPERA.TRX$_CODE_DIVERSIONS.DIVERSION_ID (confidence 0.9)