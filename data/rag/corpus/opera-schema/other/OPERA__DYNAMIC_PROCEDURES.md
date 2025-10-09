# OPERA.DYNAMIC_PROCEDURES

> Stores PLSQL procedures or Block to be executed dynamically.

## Columns
- `PROCEDURE_GROUP` (VARCHAR2) **NOT NULL** – Grouping for the procedures
- `PROCEDURE_TYPE` (VARCHAR2) **NOT NULL** – Procedure Type
- `PROCEDURE_BLOCK_SEQ` (NUMBER) – Used to split a big block into smaller chunks.
- `PROCEDURE_BLOCK` (VARCHAR2) **NOT NULL** – The procedure name or PLSQL block
- `ORDER_BY` (NUMBER) – Sequence of Execution by procedure group

## Synonyms
- opera (weight 4.789999999999991)