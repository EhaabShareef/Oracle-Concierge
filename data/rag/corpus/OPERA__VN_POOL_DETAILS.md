# OPERA.VN_POOL_DETAILS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `POOL#` (NUMBER) **NOT NULL** – Virtual Pool Number
- `VIRTUAL#` (VARCHAR2) **NOT NULL** – Virtual number.
- `CURRENTLY_ALLOCATED_YN` (VARCHAR2) **NOT NULL** – Indicates whether the virtual number is currently in use or not. Takes Y/N.
- `NO_TIMES_USED` (NUMBER) **NOT NULL** – Indicates the number of times the virtual number has been used.
- `LAST_USED` (DATE) – Indicates the last time the virtual number was used. This information will determine which virtual number is allocated next.
- `LAST_ROOM` (VARCHAR2) – Indicates the last room the virtual number was used.
- `PERMANENTLY_ASSIGNED_TO` (NUMBER) – Indicates whether the virtual number has been permanently assigned to a particular guest profile. Stores the name_id of the guest.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.VN_POOL_DETAILS.RESORT **constraint** OPERA.VN_POOL.RESORT (confidence 0.9)
- OPERA.VN_POOL_DETAILS.POOL# **constraint** OPERA.VN_POOL.POOL# (confidence 0.9)
- OPERA.RESERVATION_VIRTUAL#.POOL# **constraint** OPERA.VN_POOL_DETAILS.POOL# (confidence 0.9)
- OPERA.RESERVATION_VIRTUAL#.VIRTUAL# **constraint** OPERA.VN_POOL_DETAILS.VIRTUAL# (confidence 0.9)
- OPERA.RESERVATION_VIRTUAL#.RESORT **constraint** OPERA.VN_POOL_DETAILS.RESORT (confidence 0.9)