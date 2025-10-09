# OPERA.ALLOTMENT$ALTERNATE_DATES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `ALLOTMENT_HEADER_ID` (NUMBER) **NOT NULL** – FK Reference to Allotment$Header table.
- `ARRIVAL_DATE` (DATE) – Preferred Arrival Date.
- `DEPARTURE_DATE` (DATE) – Preferred Departure date.
- `ALTERNATE_ARRIVAL_DATE` (DATE) – Alternate Arrival Date.
- `ALTERNATE_DEPARTURE_DATE` (DATE) – Alternate Departure Date.
- `ALLOTMENT_ALT_DATE_SEQNO` (NUMBER) **NOT NULL** – Primary Key ID.
- `ROOM_CATEGORY` (VARCHAR2) – Room Type for the alternate date.
- `SINGLE_OCC_RATE` (NUMBER) – 1 Person Rate.
- `DOUBLE_OCC_RATE` (NUMBER) – 2 Person Rate.
- `TRIPLE_OCC_RATE` (NUMBER) – 3 Person Rate.
- `QUAD_OCC_RATE` (NUMBER) – 3 Person Rate.
- `PREFERRED_YN` (VARCHAR2) – Indicates the preferred alternate date.
- `SC_ROOM_CATEGORY` (VARCHAR2) – SC Room Type for the alternate date.
- `MAIN_BOOK_DATES_YN` (VARCHAR2) – Indicates if this record corresponds with the main booking dates.
- `PRIORITY` (NUMBER) – Priority to specify how the alternate dates would fit best in the property (-1 = NA, 0 = Blank, 1 = Preferred Date, 2 = Next Preferred Date, ...)

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ALLOTMENT$ALTERNATE_DATES.RESORT **constraint** OPERA.ALLOTMENT$HEADER.RESORT (confidence 0.9)
- OPERA.ALLOTMENT$ALTERNATE_DATES.ALLOTMENT_HEADER_ID **constraint** OPERA.ALLOTMENT$HEADER.ALLOTMENT_HEADER_ID (confidence 0.9)