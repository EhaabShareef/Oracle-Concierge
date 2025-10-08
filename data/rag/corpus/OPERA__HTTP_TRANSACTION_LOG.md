# OPERA.HTTP_TRANSACTION_LOG

## Columns
- `ID` (NUMBER) **NOT NULL** – Sequence Number (PK).
- `INPUT_MSG` (VARCHAR2) – Short description of the message sent.
- `REQUEST_DT` (DATE) **NOT NULL** – Date and Time of request to the vendor.
- `RESPONSE_DT` (DATE) – Date and Time of the response from the vendor.
- `REQUEST` (VARCHAR2) – Request in XML format sent to the vendor.
- `RESPONSE` (VARCHAR2) – Response in XML format received from the vendor.
- `SESSION_INFO` (VARCHAR2) – Terminal Information, used for debugging purposes.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `RESV_NAME_ID` (NUMBER) – Related Reservation Name ID for this transaction.
- `CHAIN_CODE` (VARCHAR2) – ASP chain code.

## Synonyms
- opera (weight 4.789999999999991)