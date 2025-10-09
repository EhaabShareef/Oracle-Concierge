# OPERA.OPERA$IMAGES

## Columns
- `BLOB_ID` (NUMBER) **NOT NULL** – Internal image ID.
- `BLOB_TYPE` (VARCHAR2) – Original image filename.
- `BLOB_ITEM` (BLOB) – Binary field that stores the image.
- `DESCRIPTION` (VARCHAR2) – Image Description.
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `IMG_TYPE` (VARCHAR2) **NOT NULL** – Type of image (MAP, ROOM, HOTEL, etc.).
- `BFILE_LOCATOR` (BFILE) – Stores the BFILE info of the image.
- `CHAIN_CODE` (VARCHAR2)
- `ATTACH_ID` (NUMBER) – ATTACHMENT_ID from the BLOB_ATTACHMENT table in the BLOB schema. NULL value means that the image is stored as BFILE, not BLOB.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MEETING_ROOM$IMAGES.BLOB_ID **constraint** OPERA.OPERA$IMAGES.BLOB_ID (confidence 0.9)