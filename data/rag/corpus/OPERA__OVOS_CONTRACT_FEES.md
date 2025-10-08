# OPERA.OVOS_CONTRACT_FEES

## Columns
- `ID` (NUMBER) **NOT NULL** – Primary key.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `CONTRACT_ID` (NUMBER) **NOT NULL** – Contract ID.
- `CODE` (VARCHAR2) **NOT NULL** – Fee Code.
- `TRX_CODE` (VARCHAR2) – Transaction code used to post the fee.
- `AUTO_POST` (VARCHAR2) – Indicates whether to post fee automatically or not.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created this record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who updated this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated.
- `POST_TO` (VARCHAR2) – Indicates Fee will be posted to [O]wner account or [R]eservation.
- `ACCOUNT_CODE` (NUMBER) – Reserve account code where the fee payment will go.
- `SCHEDULE` (VARCHAR2) – Schedule formula to define when to post the fee.
- `AFTER_SPLIT_YN` (VARCHAR2) – Whether to post %Revenue fee(s) before or after split.
- `CALC_SEQUENCE_NO` (NUMBER) – Order in which the fee will be calculated.
- `FORMULA` (VARCHAR2) – Calculation Formula.
- `AMOUNT` (NUMBER) – Fee Amount.
- `FREQUENCY` (VARCHAR2) – Schedule formula to define when to post the fee : [D]aily, [W]eekly, [M]onthly , [Q]uarterly, [S]emi-Annually, [A]nnually, [P]- % of Revenue, [B]- % of (Revenue - Fees), [R]-Per Stay, Per [N]ight, [C]-% on Settlement, [F] - % on Settlement.
- `OCCUPIED_BY` (VARCHAR2) – Indicates Fee is set for [O]wner Resv., [F]riends/Family Resv. or  [R]ental Resv. or [A]ll Resv.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.OVOS_CONTRACT_FEES.RESORT **constraint** OPERA.OVOS_CONTRACTS.RESORT (confidence 0.9)
- OPERA.OVOS_CONTRACT_FEES.CONTRACT_ID **constraint** OPERA.OVOS_CONTRACTS.CONTRACT_ID (confidence 0.9)