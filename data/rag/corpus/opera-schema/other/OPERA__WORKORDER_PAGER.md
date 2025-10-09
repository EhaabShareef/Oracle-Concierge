# OPERA.WORKORDER_PAGER

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `WO_NUMBER` (NUMBER) **NOT NULL** – Coresponding work order number which need to be paged
- `ESCALATION_LEVEL` (NUMBER) **NOT NULL** – Escalation level where the page was sent (1-employee, 2-dept mgr, 3-hoetl mgr)
- `PAGE_SEQ_NO` (NUMBER) **NOT NULL** – Unique number that was generated in sent_to_page table when this paging request was made
- `LAST_PAGE_REQ_DATE` (DATE) **NOT NULL** – Date on which the last paging request was made for this work order
- `PAGE_REQ_COUNT` (NUMBER) **NOT NULL** – Count of paging requests made so far
- `SHIFT_ID` (VARCHAR2) – Id of the shift to which the page request was sent
- `FIRST_PAGE_REQ_DATE` (DATE) **NOT NULL** – Date on which the firstt paging request was made for this work order
- `DEPT_ID` (VARCHAR2) – Id of the deptt to which the page request was sent

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.WORKORDER_PAGER.RESORT **constraint** OPERA.WORK_ORDERS.RESORT (confidence 0.9)
- OPERA.WORKORDER_PAGER.WO_NUMBER **constraint** OPERA.WORK_ORDERS.WO_NUMBER (confidence 0.9)