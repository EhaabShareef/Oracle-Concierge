# OPERA.RESORT_COMMISSION_DETAIL

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `COMMISSION_CODE` (VARCHAR2) **NOT NULL** – The unique identifier for this commission.  The primary key for this table.
- `TRX_CODE` (VARCHAR2) **NOT NULL** – Commissionable transaction code
- `FLAT_PERCENTAGE` (VARCHAR2) – Commission percentage or flat commission
- `AMOUNT` (NUMBER) – Amount of the commission
- `PER_STAY_YN` (VARCHAR2) – Commission is on per stay basis Y/N
- `PER_NT_YN` (VARCHAR2) – Commission is on per night basis Y/N+
- `PER_USE_YN` (VARCHAR2) – Commission is on per use Y/N
- `NET_YN` (VARCHAR2) – Commission net  Y/N
- `VAT` (NUMBER) – VAT amount for commmission
- `W_E_AMT` (NUMBER) – Weekend amount for commission
- `UDF_CALCULATION` (VARCHAR2) – UDF calculation for commission rate
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT_COMMISSION_DETAIL.RESORT **constraint** OPERA.TRX$_CODES.RESORT (confidence 0.9)
- OPERA.RESORT_COMMISSION_DETAIL.TRX_CODE **constraint** OPERA.TRX$_CODES.TRX_CODE (confidence 0.9)
- OPERA.RESORT_COMMISSION_DETAIL.RESORT **constraint** OPERA.RESORT_COMMISSION.RESORT (confidence 0.9)
- OPERA.RESORT_COMMISSION_DETAIL.COMMISSION_CODE **constraint** OPERA.RESORT_COMMISSION.COMMISSION_CODE (confidence 0.9)