# OPERA.RATE_STRATEGY_EXT_REF

> Table to Store External References to Rate Strategies. 

## Columns
- `RATE_STRATEGY_ID` (NUMBER) **NOT NULL** – This is Opera Rate Strategy Id corresponding to rate_strategy.RATE_STRATEGY_ID. 
- `INTERFACE_ID` (VARCHAR2) **NOT NULL** – Inteface Id, as the type of the external reference - depending from what external system the number was passed. 
- `EXT_RATE_STRATEGY_ID` (VARCHAR2) – Identifies the source from which the Rate Strategy Id originated. 
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created. 
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record. 
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified. 
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record. 
- `UDFC01` (VARCHAR2) – This is for future use. 
- `EXCHANGE_YN` (VARCHAR2) – Allow exchange of the Rate Strategy. 
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)