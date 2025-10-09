# OPERA.READERBOARD_OPTIONS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `OPTION_NAME` (VARCHAR2) **NOT NULL** – Name of the value.
- `OPTION_TYPE` (VARCHAR2) **NOT NULL** – Data type of the value: VARCHAR2, NUMBER, DATE
- `OPTION_SIZE` (NUMBER) – Size of the data used for formatting the txt file.
- `TAG_NAME` (VARCHAR2) – Tag name used in the XML record.
- `TABLE_NAME` (VARCHAR2) **NOT NULL** – Table where the value was extracted.
- `EXPORT_TYPE` (VARCHAR2) – Indicates the record will be marked as X=XML, T=TXT, B=BOTH, O=OPTIONAL.
- `SELECT_YN` (VARCHAR2) – Selection of the value used for the record (default is N).

## Synonyms
- opera (weight 4.789999999999991)