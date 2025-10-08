# OPERA.TRACE$GROUPS

## Columns
- `GROUPCODE` (VARCHAR2) **NOT NULL** – Trace Group Code
- `ORDER_BY` (NUMBER) – Display Order
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Trace Group Description

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.SC$FIELDS.TRACE_GROUP **constraint** OPERA.TRACE$GROUPS.GROUPCODE (confidence 0.9)
- OPERA.TRACE$CODES.TRACEGROUP **constraint** OPERA.TRACE$GROUPS.GROUPCODE (confidence 0.9)