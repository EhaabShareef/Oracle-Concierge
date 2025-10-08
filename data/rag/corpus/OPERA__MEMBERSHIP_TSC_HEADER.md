# OPERA.MEMBERSHIP_TSC_HEADER

## Columns
- `REPORT_ID` (NUMBER) **NOT NULL** – Internal seq no. of the report.
- `INSERT_DATE` (DATE) **NOT NULL** – Date when record was inserted.
- `ORDER_BY` (NUMBER) – Display seq. no.
- `RECORD_TYPE` (VARCHAR2) **NOT NULL** – Type of record. Upgrades (UP), downgrade (DN) or renewal (RE).
- `MEMBERSHIP_TYPE` (VARCHAR2) – Membership type of the member.
- `REPORT_STATUS` (VARCHAR2) **NOT NULL** – Status of the report. For future use.
- `EVAL_DATE` (DATE) – Date for which routine had run.
- `REPORT_LOG` (VARCHAR2) – Report Log.
- `REPORT_ERROR` (VARCHAR2) – Shows errors if any while processing for report at report level.
- `INSERT_USER` (NUMBER) – User who requested the batch process.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `RFM_SCORE_HDR_ID` (NUMBER) – Key to indentify RFM Score header.
- `RE_QUALIFY_YN` (VARCHAR2) – Indicates if the re-qualification process was done.
- `TMR_ACTIVE_YN` (VARCHAR2) – Indicates if the batch is run for Tier Management Reset(TMR) flag active.

## Synonyms
- opera (weight 4.789999999999991)