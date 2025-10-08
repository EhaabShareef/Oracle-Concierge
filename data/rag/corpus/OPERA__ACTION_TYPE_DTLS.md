# OPERA.ACTION_TYPE_DTLS

## Columns
- `MODULE` (VARCHAR2) **NOT NULL** – This is the module name for which the data has changed. Some of the modules are RATE, PROFILE, GROUPS, RESERVATIONS, etc.
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** – This is the action type of the changed module.
- `DATA_ELEMENT` (VARCHAR2) **NOT NULL** – The name of the changed data element.
- `GRPXMLTAGNAME` (VARCHAR2) – XML Tag name for grouping of XML message elements.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `LOV_SEQUENCE` (NUMBER) – This is the order for the LOV to be sequenced.
- `XMLTAGNAME` (VARCHAR2) – XML Tag Name for XML message sent out.
- `USAGE_CONTEXT` (VARCHAR2) – Used in LOVs. B for BOTH, L for ONE. (lowerlevel)
- `DATA_ELEMENT_DATATYPE` (VARCHAR2) – This is the data type of the data element.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ACTION_TYPE_SUBSCRIPTION_DTLS.DATA_ELEMENT **constraint** OPERA.ACTION_TYPE_DTLS.DATA_ELEMENT (confidence 0.9)
- OPERA.ACTION_TYPE_DTLS.MODULE **constraint** OPERA.ACTION_TYPE.MODULE (confidence 0.9)
- OPERA.ACTION_TYPE_DTLS.ACTION_TYPE **constraint** OPERA.ACTION_TYPE.ACTION_TYPE (confidence 0.9)
- OPERA.ACTION_TYPE_SUBSCRIPTION_DTLS.MODULE **constraint** OPERA.ACTION_TYPE_DTLS.MODULE (confidence 0.9)
- OPERA.ACTION_TYPE_SUBSCRIPTION_DTLS.ACTION_TYPE **constraint** OPERA.ACTION_TYPE_DTLS.ACTION_TYPE (confidence 0.9)