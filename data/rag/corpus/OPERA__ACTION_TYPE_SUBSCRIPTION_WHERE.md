# OPERA.ACTION_TYPE_SUBSCRIPTION_WHERE

## Columns
- `CLAUSE_ID` (NUMBER) **NOT NULL** – This is a where clause id, a sequence number.
- `EXT_SYSTEM_CODE` (VARCHAR2) **NOT NULL** – This is the external system code.
- `MODULE` (VARCHAR2) **NOT NULL** – This is the module name for which the data has changed.
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** – This is the Action type of the module.
- `DATA_ELEMENT_STATE` (VARCHAR2) **NOT NULL** – The data element state: OLD or NEW.
- `DATA_ELEMENT` (VARCHAR2) **NOT NULL** – The name of the changed data element.
- `OPERATOR` (VARCHAR2) **NOT NULL** – The type of Oracle relational operator.
- `DE_VALUE` (VARCHAR2) – This is the value of the DATA ELEMENT.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user who created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `DATABASE_ID` (VARCHAR2) – The Database ID to which this record belongs to.
- `ANDOR` (VARCHAR2) – This is the where condition connected with AND or OR.
- `UPDATE_USER` (NUMBER) – The user who modified the record.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ACTION_TYPE_SUBSCRIPTION_WHERE.EXT_SYSTEM_CODE **constraint** OPERA.ACTION_TYPE_SUBSCRIPTION.EXT_SYSTEM_CODE (confidence 0.9)
- OPERA.ACTION_TYPE_SUBSCRIPTION_WHERE.MODULE **constraint** OPERA.ACTION_TYPE_SUBSCRIPTION.MODULE (confidence 0.9)
- OPERA.ACTION_TYPE_SUBSCRIPTION_WHERE.ACTION_TYPE **constraint** OPERA.ACTION_TYPE_SUBSCRIPTION.ACTION_TYPE (confidence 0.9)
- OPERA.ACTION_TYPE_SUBSCRIPTION_WHERE.DATABASE_ID **constraint** OPERA.ACTION_TYPE_SUBSCRIPTION.DATABASE_ID (confidence 0.9)