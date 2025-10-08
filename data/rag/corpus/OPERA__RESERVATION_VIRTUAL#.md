# OPERA.RESERVATION_VIRTUAL#

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Indicates the reservation name ID for which the virtual number is allocated.
- `POOL#` (NUMBER) **NOT NULL** – Indicates the virtual pool number linked to the reservation name ID.
- `VIRTUAL#` (VARCHAR2) **NOT NULL** – Indicates the virtual number allocated to the reservation name ID.
- `USERNAME` (VARCHAR2) – User login name.
- `SESSION_ID` (NUMBER) – User sesion ID.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `PASSWORD` (VARCHAR2) – Password returned from vendor.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESERVATION_VIRTUAL#.POOL# **constraint** OPERA.VN_POOL_DETAILS.POOL# (confidence 0.9)
- OPERA.RESERVATION_VIRTUAL#.VIRTUAL# **constraint** OPERA.VN_POOL_DETAILS.VIRTUAL# (confidence 0.9)
- OPERA.RESERVATION_VIRTUAL#.RESORT **constraint** OPERA.VN_POOL_DETAILS.RESORT (confidence 0.9)
- OPERA.RESERVATION_VIRTUAL#.RESORT **constraint** OPERA.RESERVATION_NAME.RESORT (confidence 0.9)
- OPERA.RESERVATION_VIRTUAL#.RESV_NAME_ID **constraint** OPERA.RESERVATION_NAME.RESV_NAME_ID (confidence 0.9)