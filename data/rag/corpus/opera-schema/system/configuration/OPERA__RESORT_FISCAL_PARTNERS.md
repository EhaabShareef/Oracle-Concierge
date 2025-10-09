# OPERA.RESORT_FISCAL_PARTNERS

> This table will contain all the detail records for FLIP Fiscal Partners stored by resort and partner.

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `PARTNER_CODE` (VARCHAR2) **NOT NULL** – Fiscal Partner Code.
- `PRIORITY` (NUMBER) – Priority order for FLIP processing.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was updated
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that updated the record.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `CAN_DELETE_YN` (VARCHAR2) – Can this record be deleted?
- `ELECTRONIC_FOLIO_HANDLING` (VARCHAR2) – Determines behaviour of the Electronic Fiscal Folio field on the Profile.
- `BUSINESS_EVENTS_YN` (VARCHAR2) – Determines if FLIP related Business Events are created for this Fiscal Partner.
- `UNIVERSAL_PAYLOAD_YN` (VARCHAR2) – Determines if Universal Payload is created for this Fiscal Partner.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code where the Fiscal Operation was performed.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT_FISCAL_PARTNERS.PARTNER_CODE **constraint** OPERA.FISCAL_PARTNERS.PARTNER_CODE (confidence 0.9)