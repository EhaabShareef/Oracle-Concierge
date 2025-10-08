# OPERA.ACT$TRACE_DETAIL

## Columns
- `TRACE_ID` (NUMBER) **NOT NULL** – Trace ID.
- `ORDER_BY` (NUMBER) **NOT NULL** – Trace condition order.
- `CONDITION` (VARCHAR2) **NOT NULL** – Trace Condition.
- `FIELD_NAME` (VARCHAR2) **NOT NULL** – Field Name.
- `FIELD_VALUE` (VARCHAR2) – Field Value.
- `NEW_OR_OLD` (VARCHAR2) **NOT NULL** – Indicates whether the trigger takes NEW or OLD values.
- `DATA_TYPE` (VARCHAR2) **NOT NULL** – Data Type.
- `OPERATOR` (VARCHAR2) **NOT NULL** – Operator Symbol (=,<,>)
- `OPERATOR_VALUE` (VARCHAR2) **NOT NULL** – Operator Value (EQ,LS,GT).
- `OPEN_BRACKET` (VARCHAR2) – Indicates that the condition has Open Bracket "(".
- `CLOSE_BRACKET` (VARCHAR2) – Indicates that the condition has Close Bracket ")".
- `JOIN_CONDITION` (VARCHAR2) – Join Condition (AND,OR,NULL).
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ACT$TRACE_DETAIL.TRACE_ID **constraint** OPERA.ACT$TRACE.TRACE_ID (confidence 0.9)