# OPERA.MEETING_ROOM$IMAGES

## Columns
- `MRIMG_ID` (NUMBER) **NOT NULL** – Image ID (PK)
- `RESORT` (VARCHAR2) **NOT NULL** – Function Space Property
- `ROOM` (VARCHAR2) – Function Space Code
- `SETUP_CODE` (VARCHAR2) – Setup Code
- `BLOB_ID` (NUMBER) **NOT NULL** – Image ID from OPERA$IMAGES table
- `LABEL` (VARCHAR2) **NOT NULL** – Tab Page Label
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated
- `UPDATE_USER` (NUMBER) **NOT NULL** – User that updated this record
- `INSERT_USER` (NUMBER) **NOT NULL** – User that inserted this record
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Image Description
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was inserted

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MEETING_ROOM$IMAGES.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)
- OPERA.MEETING_ROOM$IMAGES.BLOB_ID **constraint** OPERA.OPERA$IMAGES.BLOB_ID (confidence 0.9)