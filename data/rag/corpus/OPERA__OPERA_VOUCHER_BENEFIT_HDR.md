# OPERA.OPERA_VOUCHER_BENEFIT_HDR

## Columns
- `VOUCHER_BENEFIT_CODE` (VARCHAR2) **NOT NULL** – Identifier for a voucher benefit.
- `VOUCHER_TYPE` (VARCHAR2) **NOT NULL** – Type of voucher type benefit is attached to. E-CERTIFICATE, PROMOTION are valid values.
- `BEGIN_DATE` (DATE) **NOT NULL** – Begin date for benefit.
- `END_DATE` (DATE) – End date for benefit.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user ID who created the record.
- `UPDATE_DATE` (DATE) – The date the record was updated.
- `UPDATE_USER` (NUMBER) – The user ID who updated the record.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `CHAIN_CODE` (VARCHAR2)
- `REF_TYPE_CODE` (VARCHAR2) – Linked code for E-certificate or promotion code.
- `RESORT` (VARCHAR2)

## Synonyms
- opera (weight 4.789999999999991)