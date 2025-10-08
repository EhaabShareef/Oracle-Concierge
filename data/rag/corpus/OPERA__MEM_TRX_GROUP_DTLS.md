# OPERA.MEM_TRX_GROUP_DTLS

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `TRX_CODE` (VARCHAR2) **NOT NULL** – The transaction code assigned to the group
- `RESORT` (VARCHAR2)
- `TRX_GROUP_CODE` (VARCHAR2) **NOT NULL** – Membership group code
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MEM_TRX_GROUP_DTLS.TRX_GROUP_CODE **constraint** OPERA.MEM_TRX_GROUP.TRX_GROUP_CODE (confidence 0.9)
- OPERA.MEM_TRX_GROUP_DTLS.CHAIN_CODE **constraint** OPERA.MEM_TRX_GROUP.CHAIN_CODE (confidence 0.9)