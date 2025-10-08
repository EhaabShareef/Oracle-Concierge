# OPERA.ADS_HURDLE_QUEUE

## Columns
- `ACTION_ID` (NUMBER) **NOT NULL** – Action ID.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `HURDLE_DATE` (DATE) **NOT NULL** – Date of the hurdle.
- `ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – Room type hurdle applies to.
- `YIELD_CATEGORY` (VARCHAR2) – Yield cateogry the hurdle applies to.
- `LOS` (NUMBER) – Length of stay.
- `DELTA` (NUMBER) – Delta amount which needs to be applied to each ceiling until maxsolds is reached.
- `HURDLE` (NUMBER) – Hurdle amount.
- `OVERRIDE` (VARCHAR2) – Overridden by user y/n.
- `UPSOLDS` (NUMBER) – Number of room types sold.
- `CEILING` (NUMBER) – Number to reach before delta is applicable.
- `MAXSOLDS` (NUMBER) – Maximum room types to sell.
- `YM_CODE` (VARCHAR2) – Yield market code.
- `ACTION_TYPE` (VARCHAR2) – Action type can be I,U,D(I- NEW HURDLE, U- UPDATE HURDLE, D-DELETE HURDLE).
- `CONSUMER` (VARCHAR2) – Business event consumer code.
- `BE_ACTION_ID` (NUMBER) – This is the business event action instance id.

## Synonyms
- opera (weight 4.789999999999991)