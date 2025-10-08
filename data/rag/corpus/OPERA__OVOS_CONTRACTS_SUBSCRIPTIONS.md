# OPERA.OVOS_CONTRACTS_SUBSCRIPTIONS

> This table stores Owner Contract Numbers mapping for external systems.

## Columns
- `CONTRACT_ID` (NUMBER) **NOT NULL** – Owner Contract''s unique key
- `INTERFACE_ID` (VARCHAR2) **NOT NULL** – External system interface id
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The User that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `EXT_CONTRACT_NUMBER` (VARCHAR2) **NOT NULL** – Owner Contract Number from external system
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `EXT_CONTRACT_TYPE` (VARCHAR2) **NOT NULL** – Owner Contract Type. [T]emplate,[U]nit (room) contract

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.OVOS_CONTRACTS_SUBSCRIPTIONS.RESORT **constraint** OPERA.OVOS_CONTRACTS.RESORT (confidence 0.9)
- OPERA.OVOS_CONTRACTS_SUBSCRIPTIONS.CONTRACT_ID **constraint** OPERA.OVOS_CONTRACTS.CONTRACT_ID (confidence 0.9)