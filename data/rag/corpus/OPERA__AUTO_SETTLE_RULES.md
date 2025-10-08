# OPERA.AUTO_SETTLE_RULES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `DEF_FOLIO_STYLE` (VARCHAR2) – The default folio style used when printing the folio.
- `FOLIO_SETTLEMENT_TYPE` (VARCHAR2) – The default folio settlement type associated with the profile.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `FOLIO_VIEW2_YN` (VARCHAR2) – Indicates whether to include postings from Window 2 when filtering reservations during the Night Audit
- `FOLIO_VIEW3_YN` (VARCHAR2) – Indicates whether to include postings from Window 3 when filtering reservations during the Night Audit
- `FOLIO_VIEW4_YN` (VARCHAR2) – Indicates whether to include postings from Window 4 when filtering reservations during the Night Audit
- `FOLIO_VIEW5_YN` (VARCHAR2) – Indicates whether to include postings from Window 5 when filtering reservations during the Night Audit
- `FOLIO_VIEW6_YN` (VARCHAR2) – Indicates whether to include postings from Window 6 when filtering reservations during the Night Audit
- `FOLIO_VIEW7_YN` (VARCHAR2) – Indicates whether to include postings from Window 7 when filtering reservations during the Night Audit
- `FOLIO_VIEW8_YN` (VARCHAR2) – Indicates whether to include postings from Window 8 when filtering reservations during the Night Audit
- `AUTO_SETTLE_DAYS` (NUMBER) – Default number of days between each auto folio settlement.
- `AUTO_SETTLE_NA_YN` (VARCHAR2) – Indicates whether to perform auto settlement during End of Day.
- `MOVE_TO_WIN_YN` (VARCHAR2) – Indicates whether to move postings to window 8 before settling folio.
- `RESV_AFS_FLAG_YN` (VARCHAR2) – Indicates whether to default the Auto Folio Settle flag when creating reservations.
- `FOLIO_VIEW1_YN` (VARCHAR2) – Indicates whether to include postings from Window 1 when filtering reservations during the Night Audit

## Synonyms
- opera (weight 4.789999999999991)