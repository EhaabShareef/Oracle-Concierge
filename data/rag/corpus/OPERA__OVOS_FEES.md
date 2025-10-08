# OPERA.OVOS_FEES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `CODE` (VARCHAR2) **NOT NULL** – Fee Code.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Fee Description.
- `FREQUENCY` (VARCHAR2) – Frequency of posting.
- `FORMULA` (VARCHAR2) – Calculation Formula.
- `AMOUNT` (NUMBER) – Fee Amount.
- `TRX_CODE` (VARCHAR2) – Transaction code used to post the fee.
- `ORDER_BY` (NUMBER) – Display Squence.
- `INACTIVE_DATE` (DATE) – Date when this record was inactivated.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created this record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who updated this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated.
- `POST_TO` (VARCHAR2) – Indicates Fee will be posted to [O]wner account or [R]eservation.
- `OCCUPIED_BY` (VARCHAR2) – Indicates Fee is set for [O]wner Resv., [F]riends/Family Resv. or  [R]ental Resv. or [A]ll Resv.
- `ACCOUNT_CODE` (NUMBER) – Reserve account code where the fee payment will go.
- `SCHEDULE` (VARCHAR2) – Schedule formula to define when to post the fee.
- `AFTER_SPLIT_YN` (VARCHAR2) – Whether to post %Revenue fee(s) before or after split.
- `AUTO_POST` (VARCHAR2) – Indicates whether to post fee automatically or not.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.OVOS_FEES.RESORT **constraint** OPERA.TRX$_CODES.RESORT (confidence 0.9)
- OPERA.OVOS_FEES.TRX_CODE **constraint** OPERA.TRX$_CODES.TRX_CODE (confidence 0.9)
- OPERA.OVOS_FEES.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)