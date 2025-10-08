# OPERA.SFA_CHAINS

## Columns
- `SFA_CODE` (VARCHAR2) **NOT NULL** – Internal SFA code.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Internal chain code.
- `DEFAULT_YN` (VARCHAR2) – Indicates the default chain for a particular SFA.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.SFA_CHAINS.SFA_CODE **constraint** OPERA.RESORT.RESORT (confidence 0.9)