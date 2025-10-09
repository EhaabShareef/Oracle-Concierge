# OPERA.ORMS_ALLOTMENT_QUOT_HDR

## Columns
- `REQUEST_ID` (NUMBER) **NOT NULL** – Unique ID of the record.
- `RESORT` (VARCHAR2) **NOT NULL** – Property code.
- `ALLOTMENT_HEADER_ID` (NUMBER) **NOT NULL** – ID of the block this quotation was requested.
- `BLOCK_STATUS` (VARCHAR2) **NOT NULL** – Status of the block when this quotation was requested.
- `REQUEST_DATE` (DATE) **NOT NULL** – Date and time when this quotation was requested.
- `REQUEST_TYPE` (VARCHAR2) **NOT NULL** – Source where this request was initiated (U - User / S - System).
- `BLOCK_BEGIN_DATE` (DATE) **NOT NULL** – Block begin date when this request was initiated.
- `BLOCK_END_DATE` (DATE) **NOT NULL** – Block end date when this request was initiated.
- `REQUESTED_AMOUNT` (NUMBER) – Estimated amount requested for the given block.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `TOTAL_ROOMS` (NUMBER) – Total Rooms on the Block during Quote generation.
- `BLOCK_CODE` (VARCHAR2) – Block Code of the Block or Inquiry.
- `RESPONSE_STATUS` (VARCHAR2) – Acceptance status of the request (ACCEPT, WATCH, REJECT, ERROR). Populated only when requested amount is provided.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ORMS_ALLOTMENT_QUOT_DTL.REQUEST_ID **constraint** OPERA.ORMS_ALLOTMENT_QUOT_HDR.REQUEST_ID (confidence 0.9)