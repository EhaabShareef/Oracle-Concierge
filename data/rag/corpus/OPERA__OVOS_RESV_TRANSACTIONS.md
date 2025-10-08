# OPERA.OVOS_RESV_TRANSACTIONS

## Columns
- `ID` (NUMBER) **NOT NULL** – Internal ID. Primary Key
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `CONTRACT_ID` (NUMBER) **NOT NULL** – Internal Contract ID.
- `RESV_NAME_ID` (NUMBER) – Internal Reservation ID.
- `BUSINESS_DATE` (DATE) **NOT NULL** – Business Date the record was inserted.
- `ROOM` (VARCHAR2) – Room Number
- `BEGIN_DATE` (DATE) – Date the guest arrived in the room as a result of check in or room move
- `END_DATE` (DATE) – Date the guest departed from the room as a result of check out or room move
- `ACCOUNT_CODE` (NUMBER) – Owner Account Internal ID
- `NAME_ID` (NUMBER) – Owner Name ID
- `REC_GROUP_ID` (NUMBER) – Internal ID to group records.
- `TRX_NO` (NUMBER) – Internal ID for the transaction posted
- `AMOUNT` (NUMBER) – Deduction or Revenue Amount.
- `PCT_SHARE` (NUMBER) – % share of an Owner
- `SEQUENCE` (NUMBER) – Order in which fee and deduction transactions will be calculated.
- `DEDUCT_ID` (NUMBER) – Internal Deduction ID from OVOS_CONTRACT_DEDUCTION.
- `DEDUCT_CODE` (VARCHAR2) – Deduction Code.
- `REMARKS` (VARCHAR2) – Remarks.
- `CORRECT_ADJUST_FLAG` (VARCHAR2) – Indicates [A]djustment(shows records as Adjustment on the statement), [C]orrection, Null = System calculated.
- `ADJ_CODE` (VARCHAR2) – Adjustment/Correction Reason Code.
- `ADJ_DESC` (VARCHAR2) – Reason for the Adjustment/Correction.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created this record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `STATEMENT_GROUP` (VARCHAR2) – Indicates group of records to show as one summary record on the statement. [P]=% of Revenue Fee, [C]=Res. Commission
- `TRUST_ACC_POINTS` (NUMBER) – Element points to share revenue from Trust account.
- `DAYS_IN_RENTAL` (NUMBER) – Number of days unit participated in rental program in the period.
- `REF_TRX_NO` (NUMBER) – TRX_NO for inter account transactions postings.
- `ELEMENT_CODE` (VARCHAR2) – Indicates that revenue is distributed from the posting for this Element Code.
- `TRX_FOR_DATE` (DATE) – Date for which the transaction was created in case of nightly calculation.
- `RECORD_TYPE` (VARCHAR2) **NOT NULL** – Indicates [R]evenue, [D]eduction or [O]wner Revenue, [F]ees, [H]ousekeeping Charges, Owner [S]hare. [TD]eduction, [TR]evenue and [TF]ees - transactions processed by Split Revenue procedure when a Revenue Pooling is active and revenue pool exists.[<code>G], [<code>T] represent  GET/TAT amount of revenue, [<code>GW], [<code>TW]  - GET/TAT withhold.

## Synonyms
- opera (weight 4.789999999999991)