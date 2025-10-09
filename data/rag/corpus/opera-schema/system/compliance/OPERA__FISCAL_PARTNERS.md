# OPERA.FISCAL_PARTNERS

> This table will contain all the Fiscal Partners that FLIP communicates with.

## Columns
- `PARTNER_CODE` (VARCHAR2) **NOT NULL** – Fiscal Partner Code.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Description for this partner code.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was updated
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that updated the record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.FISCAL_PARTNER_OPERATIONS.PARTNER_CODE **constraint** OPERA.FISCAL_PARTNERS.PARTNER_CODE (confidence 0.9)
- OPERA.RESORT_FISCAL_PARTNERS.PARTNER_CODE **constraint** OPERA.FISCAL_PARTNERS.PARTNER_CODE (confidence 0.9)
- OPERA.RESORT_FISCAL_OPERATIONS.PARTNER_CODE **constraint** OPERA.FISCAL_PARTNERS.PARTNER_CODE (confidence 0.9)