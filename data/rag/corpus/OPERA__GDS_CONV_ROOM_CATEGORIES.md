# OPERA.GDS_CONV_ROOM_CATEGORIES

## Columns
- `GDS_HOST` (VARCHAR2) **NOT NULL**
- `RESORT` (VARCHAR2) **NOT NULL**
- `ROOM_CATEGORY` (VARCHAR2) **NOT NULL**
- `GDS_ROOM_CATEGORY` (VARCHAR2) **NOT NULL**
- `GDS_ROOM_DESCRIPTION` (VARCHAR2)
- `BEGIN_DATE` (DATE) **NOT NULL**
- `END_DATE` (DATE)
- `UPDATE_DATE` (DATE) **NOT NULL**
- `UPDATE_USER` (NUMBER) **NOT NULL**
- `INSERT_DATE` (DATE) **NOT NULL**
- `INSERT_USER` (NUMBER) **NOT NULL**
- `GDS_ROOM_ORDER` (NUMBER)
- `ROOM_CREATE_YN` (VARCHAR2) **NOT NULL**
- `ROOM_UPDATE_DATE` (DATE)
- `ACTIVATE_YN` (VARCHAR2)
- `GDS_BED_TYPE_CODE` (VARCHAR2)
- `SELL_SEQUENCE` (NUMBER)
- `RD1` (VARCHAR2) – Room Description Line 1
- `RD2` (VARCHAR2) – Room Description Line 2
- `RD3` (VARCHAR2) – Room Description Line 3
- `GDS_ROOM_CODE_NAME` (VARCHAR2) – Alternate room code for the selected channel.
- `GDS_ROOM_SHORT_DESC` (VARCHAR2) – Short description.
- `THRESHOLD_RTI` (NUMBER) – Threshold Value for Booking Limit Real time message.
- `ROOM_VIEW_CODE` (VARCHAR2) – Indicates code used by world span for room view.
- `ROOM_QUAL_CODE` (VARCHAR2) – Indicates code used by Galileo for room qualifer.
- `BASE_ALLOCATION` (NUMBER) – Base room allocation for the room type. Used for EQC type channels.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GDS_CONV_ROOM_CATEGORIES.GDS_HOST **constraint** OPERA.GDS_CONV_RESORTS.GDS_HOST (confidence 0.9)
- OPERA.GDS_CONV_ROOM_CATEGORIES.RESORT **constraint** OPERA.GDS_CONV_RESORTS.RESORT (confidence 0.9)