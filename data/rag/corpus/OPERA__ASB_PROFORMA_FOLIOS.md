# OPERA.ASB_PROFORMA_FOLIOS

## Columns
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Internal unique id for reservation
- `BEGIN_DATE` (DATE) **NOT NULL** – Begin date of the rental cycle.
- `END_DATE` (DATE) **NOT NULL** – End Date of the rental cycle
- `AMOUNT` (NUMBER) – Amount charges on Proforma folio.
- `FIRST_ISSUE_DATE` (DATE) – Date when folio was issued first time.
- `LAST_ISSUE_DATE` (DATE) – Date when last folio was issued.
- `ISSUE_COUNT` (NUMBER) – Number of times folio was issued.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created this record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated
- `SEQ_NO` (NUMBER) – ProForma sequence number.
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who updated this record.

## Synonyms
- opera (weight 4.789999999999991)