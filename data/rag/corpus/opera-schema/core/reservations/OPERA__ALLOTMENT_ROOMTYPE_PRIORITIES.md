# OPERA.ALLOTMENT_ROOMTYPE_PRIORITIES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – Room Type that this record corresponds to.
- `PRIORITY` (NUMBER) – Sequence number that identifies the user's priority for this room type in this business block
- `PRIORITY_TYPE` (VARCHAR2) – Priority Type.  Default Value is PMSGRID
- `DOWNLOAD_RESORT` (VARCHAR2) – Resort record was downloaded from
- `DOWNLOAD_SREP` (NUMBER) – User record was dowloaded to
- `DOWNLOAD_DATE` (DATE) – Date the record was dowloaded
- `UPLOAD_DATE` (DATE) – Date the record was uploaded
- `LAPTOP_CHANGE` (NUMBER) – Laptop change indicator
- `ALLOTMENT_HEADER_ID` (NUMBER) **NOT NULL** – Business Block ID

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ALLOTMENT_ROOMTYPE_PRIORITIES.RESORT **constraint** OPERA.ALLOTMENT$HEADER.RESORT (confidence 0.9)
- OPERA.ALLOTMENT_ROOMTYPE_PRIORITIES.ALLOTMENT_HEADER_ID **constraint** OPERA.ALLOTMENT$HEADER.ALLOTMENT_HEADER_ID (confidence 0.9)