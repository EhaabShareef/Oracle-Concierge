# OPERA.SC_CEILING_ACTION

> Action Log Table for SC_CEILING

## Columns
- `ACTION_ID` (NUMBER) **NOT NULL** – Sequence Number PK
- `RESORT` (VARCHAR2) **NOT NULL** – Property for Sales Allowance
- `CEILING_DATE` (DATE) **NOT NULL** – Allowance Date
- `PMS_ROOMTYPE` (VARCHAR2) – Room Type
- `OLD_QUANTITY` (NUMBER) – Old Quantity before change
- `NEW_QUANTITY` (NUMBER) – New Quantity after change
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** – Action Type
- `ACTION_DESC` (VARCHAR2) – Action Type Description
- `MACHINE` (VARCHAR2) – User Machine
- `TERMINAL_ID` (VARCHAR2) – User Terminal ID
- `INSERT_DATE` (DATE) **NOT NULL**
- `INSERT_USER` (NUMBER) **NOT NULL**

## Synonyms
- opera (weight 4.789999999999991)