# OPERA.CRO_CHAINS

## Columns
- `CRO_CODE` (VARCHAR2) **NOT NULL** – Internal CRO code
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Internal chain code
- `DEFAULT_YN` (VARCHAR2) – Indicates the default chain for a particular CRO.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.CRO_CHAINS.CRO_CODE **constraint** OPERA.RESORT.RESORT (confidence 0.9)