# OPERA.IFC_DC

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `SELECTOR` (VARCHAR2) – Payment method number.
- `DP_CODE` (VARCHAR2) – Department code.
- `TEXT` (VARCHAR2) – Description.
- `DBF_LOGO` (VARCHAR2) – Database name.
- `DIALED_DIGITS` (VARCHAR2) – Dialed digits value received from the IFC. Used in DC selection.
- `SERVING_PERIOD` (VARCHAR2) – Serving Time received from the IFC.
- `REVENUE_CENTER` (VARCHAR2) – Revenue Center received from the IFC.
- `TERMINAL` (VARCHAR2) – Workstation ID received from the IFC.
- `PAYMENT_NUMBER` (VARCHAR2) – Payment number received from the IFC.
- `ITEM_NUMBER` (VARCHAR2) – Item number
- `USERID` (VARCHAR2) – UserID received from the IFC.
- `POST_ROUTE` (VARCHAR2) – Post route value received from the IFC. Used in DC selection.
- `LINE_TYPE` (VARCHAR2) – Line type value received from the IFC. Used in DC selection.
- `ROW_NUM` (NUMBER) – Internal rownumber for split codes setup for the same record.

## Synonyms
- opera (weight 4.789999999999991)