# OPERA.VAULT_CONVERSION_LOG

## Columns
- `ID` (NUMBER) **NOT NULL** – Sequence Number (PK).
- `INPUT_MSG` (VARCHAR2) – Short description of the message sent.
- `REQUEST_DT` (DATE) **NOT NULL** – Date and Time of request to the vendor.
- `RESPONSE_DT` (DATE) – Date and Time of the response from the vendor.
- `REQUEST` (CLOB) – Request in XML format sent to the vendor.
- `RESPONSE` (CLOB) – Response in XML format received from the vendor.
- `SESSION_INFO` (VARCHAR2) – Terminal Information, used for debugging purposes.

## Synonyms
- opera (weight 4.789999999999991)