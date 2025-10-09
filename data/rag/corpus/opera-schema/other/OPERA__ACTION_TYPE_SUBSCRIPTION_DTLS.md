# OPERA.ACTION_TYPE_SUBSCRIPTION_DTLS

## Columns
- `EXT_SYSTEM_CODE` (VARCHAR2) **NOT NULL** – This is the Name of the external system code.
- `MODULE` (VARCHAR2) **NOT NULL** – This is the module name for which the data has changed.
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** – This is the Action type of the module.
- `DATA_ELEMENT` (VARCHAR2) **NOT NULL** – The name of the data element changed.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user who created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user who modified the record.
- `DATABASE_ID` (VARCHAR2) – The Database ID to which this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ACTION_TYPE_SUBSCRIPTION_DTLS.DATA_ELEMENT **constraint** OPERA.ACTION_TYPE_DTLS.DATA_ELEMENT (confidence 0.9)
- OPERA.ACTION_TYPE_SUBSCRIPTION_DTLS.MODULE **constraint** OPERA.ACTION_TYPE_DTLS.MODULE (confidence 0.9)
- OPERA.ACTION_TYPE_SUBSCRIPTION_DTLS.ACTION_TYPE **constraint** OPERA.ACTION_TYPE_DTLS.ACTION_TYPE (confidence 0.9)