# OPERA.VENDOR_SCANNER

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `VENDOR_NAME` (VARCHAR2) **NOT NULL** – Vendor Identification Code. ( uppercase )
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `VENDOR_JAR_FILE_NAME` (VARCHAR2) **NOT NULL** – Name of the vendor interface JAR file containing the scanner code.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `ACTIVE_YN` (VARCHAR2) – Indicates an active record for the particular property.
- `VENDOR_MODE` (VARCHAR2) – Indicates a mode associated with a vendor: [STANDARD] or [ADVANCED].

## Synonyms
- opera (weight 4.789999999999991)