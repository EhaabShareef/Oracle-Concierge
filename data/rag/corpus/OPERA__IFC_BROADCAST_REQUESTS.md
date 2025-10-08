# OPERA.IFC_BROADCAST_REQUESTS

## Columns
- `REQUEST_ID` (VARCHAR2) **NOT NULL** – Request ID used to identify the request/response.
- `IFC_CTRL_ID` (NUMBER) – Interface for which the request is generated.
- `REQUEST_ACTION` (VARCHAR2) – Action name of the requestor.
- `USERNAME` (VARCHAR2) **NOT NULL** – User who initiated the request.
- `EXPIRY_TIME` (DATE) – Stores the expiry time that will have the timeout added to insert date.
- `REQUEST_INFO` (VARCHAR2) – Information to be used along with the response message.
- `TIMEOUT_YN` (VARCHAR2) – The request will be timed out, if 'Y'.
- `WSNUM` (VARCHAR2) – Terminal name.
- `KEYCODER` (VARCHAR2) – Key encoder.
- `GUESTNUM` (VARCHAR2) – Guest number- resv_name_id.
- `ROOMNUM` (VARCHAR2) – Guest room number.
- `SEQUENCENUM` (VARCHAR2) – Transaction sequence number (EFT).
- `PARAMETERS` (VARCHAR2) – Parameter list available for any operation.
- `RECEIPT_INFO` (VARCHAR2) – Stores EFT Receipt Information.
- `KEY_NUMBER` (NUMBER) – Key Number is stored in this column.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `SESSION_ID` (NUMBER) **NOT NULL** – Session ID to identify and send the response to the correct user session.

## Synonyms
- opera (weight 4.789999999999991)