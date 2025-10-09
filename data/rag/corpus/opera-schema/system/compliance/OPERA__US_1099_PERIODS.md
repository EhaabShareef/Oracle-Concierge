# OPERA.US_1099_PERIODS

## Columns
- `RECIPIENT_TYPE` (VARCHAR2) **NOT NULL** – 1099 Recipient for whom the period is defined. [O]wner, [T]ravel Agent, [S]ource.
- `PERIOD_ID` (NUMBER) **NOT NULL** – Internal ID.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `PERIOD` (VARCHAR2) **NOT NULL** – Period Name/Code.
- `BEGIN_DATE` (DATE) **NOT NULL** – Begin date of period.
- `END_DATE` (DATE) **NOT NULL** – End date of period.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created this record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `FILING_MODE` (VARCHAR2) – Indicates IRS 1099 Filing Mode. [E]lectronic, [P]aper
- `FIRST_SENT_DATE` (DATE) – Date when first time 1099s were sent.
- `SENT_COUNT` (NUMBER) – Number of time 1099s were sent
- `LAST_SENT_DATE` (DATE) – Date when last time 1099s were sent
- `FILE_STATUS` (VARCHAR2) – IRS Filing Status for 1099( [N]-not sent, [Y]-sent, [M]-modified )
- `CORRECTION_REF_FILE` (VARCHAR2) – Original File name for Correction Filing Reference
- `UPDATE_USER` (NUMBER) – User who updated this record
- `UPDATE_DATE` (DATE) – Date this record was updated

## Synonyms
- opera (weight 4.789999999999991)