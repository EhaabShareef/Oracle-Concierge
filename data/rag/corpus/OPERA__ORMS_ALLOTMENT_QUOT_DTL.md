# OPERA.ORMS_ALLOTMENT_QUOT_DTL

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property code.
- `ALLOTMENT_DATE` (DATE) **NOT NULL** – Allotment Date for the request.
- `YIELD_CATEGORY` (VARCHAR2) **NOT NULL** – Requested yield category.
- `REQUESTED_ROOMS` (NUMBER) **NOT NULL** – No. of rooms requested.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `REQUEST_ID` (NUMBER) **NOT NULL** – Unique ID of the request.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ORMS_ALLOTMENT_QUOT_RESP.REQUEST_ID **constraint** OPERA.ORMS_ALLOTMENT_QUOT_DTL.REQUEST_ID (confidence 0.9)
- OPERA.ORMS_ALLOTMENT_QUOT_RESP.RESORT **constraint** OPERA.ORMS_ALLOTMENT_QUOT_DTL.RESORT (confidence 0.9)
- OPERA.ORMS_ALLOTMENT_QUOT_RESP.ALLOTMENT_DATE **constraint** OPERA.ORMS_ALLOTMENT_QUOT_DTL.ALLOTMENT_DATE (confidence 0.9)
- OPERA.ORMS_ALLOTMENT_QUOT_RESP.YIELD_CATEGORY **constraint** OPERA.ORMS_ALLOTMENT_QUOT_DTL.YIELD_CATEGORY (confidence 0.9)
- OPERA.ORMS_ALLOTMENT_QUOT_DTL.REQUEST_ID **constraint** OPERA.ORMS_ALLOTMENT_QUOT_HDR.REQUEST_ID (confidence 0.9)