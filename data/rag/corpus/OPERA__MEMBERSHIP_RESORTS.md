# OPERA.MEMBERSHIP_RESORTS

## Columns
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL** – Membership type
- `INTERNAL_REF_VALUE` (VARCHAR2) **NOT NULL** – Internal value
- `EXTERNAL_REF_TYPE` (VARCHAR2) **NOT NULL** – Indicates the type of data
- `EXTERNAL_REF_VALUE` (VARCHAR2) **NOT NULL** – Value of the external data
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MEMBERSHIP_RESORTS.MEMBERSHIP_TYPE **constraint** OPERA.MEMBERSHIP_TYPES.MEMBERSHIP_TYPE (confidence 0.9)
- OPERA.MEMBERSHIP_RESORTS.CHAIN_CODE **constraint** OPERA.MEMBERSHIP_TYPES.CHAIN_CODE (confidence 0.9)