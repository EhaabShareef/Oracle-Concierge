# OPERA.PROP_CHARGE_EXEMPTIONS_CONFIG

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that this record belongs to.
- `EXEMPTION_ID` (NUMBER) **NOT NULL** – The Property / Custom Exemption ID.
- `EXEMPTION_CODE` (VARCHAR2) **NOT NULL** – The Property / Custom Exemption Code.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Description.
- `PERCENT` (NUMBER) – Exemption Percentage.
- `BEGIN_DATE` (DATE) – The begin date of the exemption.
- `END_DATE` (DATE) – The end date of the exemption.
- `SEASON_CODE` (VARCHAR2) – Season Code.
- `INACTIVE_DATE` (DATE) – Inactive Date.
- `INSERT_DATE` (DATE) **NOT NULL** – The date when this record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who inserted the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date when this record was last changed.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who changed this record the last time.
- `PROPERTY_EXEMPTION_YN` (VARCHAR2) – Indicates if the exemption is defined at the property level which will be applied, as a discount, to all the in-house guests while calculating the Custom Charge amount.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.PROP_CHARGE_RESV_EXEMPTIONS.RESORT **constraint** OPERA.PROP_CHARGE_EXEMPTIONS_CONFIG.RESORT (confidence 0.9)
- OPERA.PROP_CHARGE_RESV_EXEMPTIONS.EXEMPTION_ID **constraint** OPERA.PROP_CHARGE_EXEMPTIONS_CONFIG.EXEMPTION_ID (confidence 0.9)