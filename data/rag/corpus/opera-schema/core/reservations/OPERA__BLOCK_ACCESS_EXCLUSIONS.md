# OPERA.BLOCK_ACCESS_EXCLUSIONS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property - Link to allotment$header table.
- `ALLOTMENT_HEADER_ID` (NUMBER) **NOT NULL** – Link to allotment$header table.
- `ACCESS_SOURCE_TYPE` (VARCHAR2) **NOT NULL** – Always CRO.
- `ACCESS_SOURCE_VALUE` (VARCHAR2) **NOT NULL** – CRO code.
- `PERM_MODIFY` (VARCHAR2) – Has permission to modify reservations for the block.
- `PERM_CANCEL` (VARCHAR2) – Has permission to cancel reservations for the block.
- `INSERT_DATE` (DATE) **NOT NULL**
- `INACTIVE_DATE` (DATE) – Inactive date.
- `UPDATE_DATE` (DATE) **NOT NULL**
- `UPDATE_USER` (NUMBER) **NOT NULL**
- `INSERT_USER` (NUMBER) **NOT NULL**
- `HIDE_FROM_AVAIL_YN` (VARCHAR2) – Hide(Y) / Display (N): Access excluded business blocks in availability screen.
- `PERM_CREATE` (VARCHAR2) – Has permission to create reservations for the block.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.BLOCK_ACCESS_EXCLUSIONS.RESORT **constraint** OPERA.ALLOTMENT$HEADER.RESORT (confidence 0.9)
- OPERA.BLOCK_ACCESS_EXCLUSIONS.ALLOTMENT_HEADER_ID **constraint** OPERA.ALLOTMENT$HEADER.ALLOTMENT_HEADER_ID (confidence 0.9)