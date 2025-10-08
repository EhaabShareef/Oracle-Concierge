# OPERA.MEM_TRX_GROUP

## Columns
- `TRX_GROUP_CODE` (VARCHAR2) **NOT NULL** – Membership Transaction group
- `DESCRIPTION` (VARCHAR2) – Description of Membership group
- `ORDER_BY` (NUMBER) – Display sequence
- `INCLUDE_EXCLUDE` (VARCHAR2) **NOT NULL** – Not used
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MEM_TRX_GROUP_DTLS.TRX_GROUP_CODE **constraint** OPERA.MEM_TRX_GROUP.TRX_GROUP_CODE (confidence 0.9)
- OPERA.MEM_TRX_GROUP_DTLS.CHAIN_CODE **constraint** OPERA.MEM_TRX_GROUP.CHAIN_CODE (confidence 0.9)