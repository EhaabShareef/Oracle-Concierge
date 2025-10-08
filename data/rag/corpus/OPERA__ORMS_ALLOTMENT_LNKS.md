# OPERA.ORMS_ALLOTMENT_LNKS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property code.
- `ALLOTMENT_HEADER_ID` (NUMBER) **NOT NULL** – Block ID.
- `LINKED_ALLOTMENT_ID` (NUMBER) **NOT NULL** – Linked block ID.
- `LINK_SEQUENCE` (NUMBER) **NOT NULL** – Linked block sequence.
- `LINKED_BY` (VARCHAR2) **NOT NULL** – Who linked the block? The possibilities are [S]ystem, [C]ycle, [U]ser and User linked [G]roup Cycle.
- `CYCLE_START` (DATE) – Cycle start date for wholesale blocks.
- `CYCLE_END` (DATE) – Cycle end date for wholesale block.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)