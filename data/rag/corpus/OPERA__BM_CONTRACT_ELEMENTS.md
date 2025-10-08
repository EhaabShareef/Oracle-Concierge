# OPERA.BM_CONTRACT_ELEMENTS

## Columns
- `CONTRACT_ID` (NUMBER) **NOT NULL** – Link to bm_contracts.
- `SEQ` (NUMBER) **NOT NULL** – Sequential number of the line within a contract.
- `RANGE` (VARCHAR2) – Number of transaction from (for rebates).
- `MIN_RANGE` (NUMBER) – Transaction range.
- `MAX_RANGE` (NUMBER) – Transaction range.
- `PRICE` (NUMBER) – Unit price.
- `CURRENCY` (VARCHAR2) – Currency Code.
- `PRICE_BASED_ON` (VARCHAR2) – Price based on: R=Number of Rooms, P=Number of Properties, F=Flat Fee, %-Percentage.
- `NOTE` (VARCHAR2)
- `TRX_CODE` (VARCHAR2) – Export transaction code.
- `INSERT_DATE` (DATE) **NOT NULL**
- `INSERT_USER` (NUMBER) **NOT NULL**
- `UPDATE_DATE` (DATE) **NOT NULL**
- `UPDATE_USER` (NUMBER) **NOT NULL**
- `FREQUENCY` (VARCHAR2) – Frequency of the fee: 1 monthly, 3 quarterly, 6 half year, 12 yearly, 0 once time fee.
- `CHANNEL_TYPE` (VARCHAR2) – Channel type code.
- `CHANNEL` (VARCHAR2) – Channel code.
- `TYPE` (VARCHAR2) – Type of contract Element: S=Setup Fee, M=Maintenance Fee, T=Transaction Fee, F=Fax Delivery Fee, R-Rebate, N-Minimum Fee, M-Misc.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.BM_CONTRACT_ELEMENTS.CONTRACT_ID **constraint** OPERA.BM_CONTRACTS.CONTRACT_ID (confidence 0.9)
- OPERA.BM_RESERVATIONS.CONTRACT_ID **constraint** OPERA.BM_CONTRACT_ELEMENTS.CONTRACT_ID (confidence 0.9)
- OPERA.BM_RESERVATIONS.SEQ **constraint** OPERA.BM_CONTRACT_ELEMENTS.SEQ (confidence 0.9)