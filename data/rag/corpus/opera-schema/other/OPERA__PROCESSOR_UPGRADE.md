# OPERA.PROCESSOR_UPGRADE

> Repository to store the external binary images for auto upgrades.

## Columns
- `NAME` (VARCHAR2) **NOT NULL** – Name of the image file.
- `IMAGE` (BLOB) **NOT NULL** – Binary executable process image.
- `IMAGE_DATE` (DATE) **NOT NULL** – Timestamp of the image.
- `IMAGE_SIZE` (NUMBER) **NOT NULL** – Size of the image.
- `IMAGE_VERSION` (VARCHAR2) **NOT NULL** – Version of the image.
- `INSERT_DATE` (DATE) **NOT NULL** – Timestamp when the record was created.
- `UPDATE_DATE` (DATE) **NOT NULL** – Timestamp when the record was updated.
- `COMPRESSED_SIZE` (NUMBER) – Size of the compressed image.
- `CRC` (NUMBER) – Cyclic redundancy checksum of the image blob.
- `COMPRESSED_YN` (VARCHAR2) **NOT NULL** – Whether the image stored in this record is compressed or not.

## Synonyms
- opera (weight 4.789999999999991)