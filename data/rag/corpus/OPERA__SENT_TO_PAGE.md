# OPERA.SENT_TO_PAGE

## Columns
- `TO_PAGE_SEQ_NO` (NUMBER) **NOT NULL** – A unique number generated for every paging request
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `TO_PAGE_STRING` (VARCHAR2) **NOT NULL** – The actual string that needs to be paged
- `LAST_PAGE_REQUESTED_DATE` (DATE) **NOT NULL** – Last date/time on which page was requested
- `LAST_PAGE_SENT_DATE` (DATE) – Last date/time on which this record was paged
- `PAGER_NUMBER` (VARCHAR2) – Pager number to which it needs to be paged
- `PAGE_SENT_YN` (VARCHAR2) – A flag to indicate whether the record was paged or not
- `PAGE_COUNT` (NUMBER) – Successful count indicating how many times actualy it was paged so far
- `NUMERIC_PAGE_YN` (VARCHAR2) – Indicates whether the pag string is to be considered as numeric pager or not
- `TOTAL_ATTEMPTS_MADE` (NUMBER) – Total number of attempts that were made so far in order to page thisthese attempts include successful as well as failure attempts

## Synonyms
- opera (weight 4.789999999999991)