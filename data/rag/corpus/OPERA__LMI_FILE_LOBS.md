# OPERA.LMI_FILE_LOBS

## Columns
- `FILE_ID` (NUMBER) – File ID for which the errors are generated.
- `FILE_CLOB` (CLOB) – The File uploded stored as a CLOB.
- `ERROR_CLOB` (CLOB) – Errors File.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.LMI_FILE_LOBS.FILE_ID **constraint** OPERA.LMI_FILES.FILE_ID (confidence 0.9)