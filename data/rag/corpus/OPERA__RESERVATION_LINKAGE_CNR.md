# OPERA.RESERVATION_LINKAGE_CNR

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `CONNECT_TO_RESV_NAME_ID` (NUMBER) **NOT NULL** – Internal number of the connection rooms reservation
- `CONNECTED_RESV_NAME_ID` (NUMBER) **NOT NULL** – Internal number of the already connected room
- `CONNECT_TO_ROOM` (VARCHAR2) – Room number of the connection room
- `CONNECTED_ROOM` (VARCHAR2) – Room number of the already connected room

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESERVATION_LINKAGE_CNR.CONNECT_TO_RESV_NAME_ID **constraint** OPERA.RESERVATION_NAME.RESV_NAME_ID (confidence 0.9)
- OPERA.RESERVATION_LINKAGE_CNR.CONNECTED_RESV_NAME_ID **constraint** OPERA.RESERVATION_NAME.RESV_NAME_ID (confidence 0.9)
- OPERA.RESERVATION_LINKAGE_CNR.RESORT **constraint** OPERA.RESERVATION_NAME.RESORT (confidence 0.9)