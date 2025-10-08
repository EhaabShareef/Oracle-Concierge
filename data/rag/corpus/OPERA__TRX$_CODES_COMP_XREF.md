# OPERA.TRX$_CODES_COMP_XREF

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to
- `TRX_CODE` (VARCHAR2) **NOT NULL** – Transaction Code from TRX$_CODES table
- `COMP_TRX_CODE` (VARCHAR2) **NOT NULL** – Comp Transaction Code that the trx_code value will be posted against

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.TRX$_CODES_COMP_XREF.COMP_TRX_CODE **constraint** OPERA.TRX$_CODES.TRX_CODE (confidence 0.9)
- OPERA.TRX$_CODES_COMP_XREF.TRX_CODE **constraint** OPERA.TRX$_CODES.TRX_CODE (confidence 0.9)
- OPERA.TRX$_CODES_COMP_XREF.RESORT **constraint** OPERA.TRX$_CODES.RESORT (confidence 0.9)