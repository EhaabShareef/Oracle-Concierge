# OPERA.CASHIERS$

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `CASHIER_ID` (NUMBER) **NOT NULL** – Uniquely identifies each cashier.
- `TITLE` (VARCHAR2) – Description of the cashier.
- `AMT_FLOAT` (NUMBER) **NOT NULL** – The initial amount the cashier should have every day.
- `INCLUDE_FLOAT` (VARCHAR2) **NOT NULL** – Parameter to set up whether the cashier has to drop the whole cash including the float or just the amt excess of float.
- `GEN_CASHIER_YN` (VARCHAR2) – Determines whether the cashier is a General cashier.
- `TIMEOFLASTCLOSE` (DATE) – Time cashier last closed on that day.
- `CASHIER_BAL` (NUMBER) – At the time he closes his account on that day after drop off the difference in cash he has to pay or has to be paid.
- `DATEOFLASTUSE` (DATE) – Date of last use.
- `LAST_OPENED` (DATE) – Date Last Opened.
- `MAX_NO_OPEN` (NUMBER) – The no. of times cashier is allowed to open per day.
- `TIMEOFFIRSTOPEN` (DATE) – Time first time he opened on that day.
- `TIMES_OPENED` (NUMBER) – The no. of times the cashier opened his account today.
- `AMT_DIFF_INITIAL` (NUMBER) – The difference in cash the cashier must pay or receive when the cashier is set up.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `ACTIVE_YN` (VARCHAR2) – Active or Inactive.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `TRAN_ACTION_ID` (NUMBER) – Action ID to identify the corresponding acton performed by the cashier.
- `CSR_TRX_NO` (NUMBER) – CSR Trx No.
- `KIOSK_CASHIER_YN` (VARCHAR2) – Identifies if the cashier is used by KIOSK interfaces. Only one KIOSK cashier is allowed.
- `RESERVED_YN` (VARCHAR2) – Identifies if this cashier is currently being used as a floating cashier.
- `RESERVED_RESORT` (VARCHAR2) – Property that this cashier is reserved for. Used for floating cashier functionality.
- `CLOSURE_NO` (NUMBER)
- `INTERNAL_UPDATE_YN` (VARCHAR2) – Internally used.
- `STATE` (VARCHAR2) – Specifies the current staus of the cashier opened or closed.
- `INTERFACE_CASHIER_YN` (VARCHAR2) – Decides whether the cashier number is used in interfaces or not. The interface cashiers cannot have numbers more than 999.
- `CLOSURE_IN_PROGRESS_YN` (VARCHAR2) – Indicates if the cashier is in progress to be closed.

## Synonyms
- opera (weight 4.789999999999991)