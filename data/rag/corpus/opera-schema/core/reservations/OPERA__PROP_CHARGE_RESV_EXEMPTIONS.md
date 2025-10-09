# OPERA.PROP_CHARGE_RESV_EXEMPTIONS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Reservation Name ID.
- `EXEMPTION_ID` (NUMBER) **NOT NULL** – Exemption ID.
- `RESERVATION_DATE` (DATE) – Reservation / Stay date.
- `QUANTITY` (NUMBER) – Quantity.
- `INSERT_DATE` (DATE) **NOT NULL** – The date when this record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who inserted the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date when this record was last changed.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who changed this record the last time.
- `GUID` (RAW) – Unique Row Identifier.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.PROP_CHARGE_RESV_EXEMPTIONS.RESORT **constraint** OPERA.PROP_CHARGE_EXEMPTIONS_CONFIG.RESORT (confidence 0.9)
- OPERA.PROP_CHARGE_RESV_EXEMPTIONS.EXEMPTION_ID **constraint** OPERA.PROP_CHARGE_EXEMPTIONS_CONFIG.EXEMPTION_ID (confidence 0.9)