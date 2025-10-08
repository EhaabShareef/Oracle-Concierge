# OPERA.IFC_BATCH_REQUESTS

## Columns
- `RESORT` (VARCHAR2) – Resort in which the action needs to be performed.
- `REQUEST_ACTION` (VARCHAR2) **NOT NULL** – Batch request action. To be used by individual batch handlers.
- `RESV_NAME_ID` (NUMBER) – Guest reservation id.
- `IFC_CTRL_ID` (NUMBER) – Interface that requested the action.
- `INSERT_DATE` (DATE) – Date the request was inserted.
- `UPDATE_DATE` (DATE) – Date the request was last updated.
- `AUDSID` (NUMBER) – Stores the AUDSID of  session that requested the batch handling.

## Synonyms
- opera (weight 4.789999999999991)