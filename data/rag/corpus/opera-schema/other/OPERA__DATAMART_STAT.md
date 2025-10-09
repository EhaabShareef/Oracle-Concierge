# OPERA.DATAMART_STAT

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property for which Statistics are stored.
- `STAT_TYPE` (VARCHAR2) **NOT NULL** – Type of Statiscs. Eg Reservation Daily Statistics, Managers Report, Financial Statistics etc.
- `STAT_DATE` (DATE) **NOT NULL** – Date on which the statistics are aggregated.
- `TOTAL_MESSAGES` (NUMBER) – Total number of messages processed.
- `TOTAL_SUCCESS` (NUMBER) – Total messages which were successfull.
- `TOTAL_FAILED` (NUMBER) – Total messages which failed.
- `TOTAL_SUSPENDED` (NUMBER) – Total messages which were suspended.
- `LAST_UPDATE_DATE` (DATE) **NOT NULL** – The date and time when this record was last updated.

## Synonyms
- opera (weight 4.789999999999991)