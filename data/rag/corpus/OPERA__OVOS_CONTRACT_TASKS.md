# OPERA.OVOS_CONTRACT_TASKS

## Columns
- `ID` (NUMBER) **NOT NULL** – Primary Key.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `CONTRACT_ID` (NUMBER) **NOT NULL** – Contract ID.
- `TASK_CODE` (VARCHAR2) **NOT NULL** – Task Code.
- `TASK_RHYTHM` (VARCHAR2) **NOT NULL** – Schedule when the task will be done.
- `AMOUNT` (NUMBER) **NOT NULL** – Charge for the task.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created this record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated.
- `TRX_CODE` (VARCHAR2) – Transaction code used to post the fees.
- `POST_TO` (VARCHAR2) – Indicates if Housekeeping Task Charge will be posted to (O)wner account or (R)eservation.
- `POSTING_RULE` (VARCHAR2) – Defines the rule whether to post the task charge or not.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who updated this record.
- `OCCUPIED_BY` (VARCHAR2) – Indicates Housekeeping Task will be set for (O)wner Resv., (F)riends/Family Resv. or  (R)ental Resv. or (A)ll Resv.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.OVOS_CONTRACT_TASKS.RESORT **constraint** OPERA.OVOS_CONTRACTS.RESORT (confidence 0.9)
- OPERA.OVOS_CONTRACT_TASKS.CONTRACT_ID **constraint** OPERA.OVOS_CONTRACTS.CONTRACT_ID (confidence 0.9)