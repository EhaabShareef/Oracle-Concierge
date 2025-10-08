# OPERA.OCRM_RESV_STAY_OFFER_LINK

## Columns
- `RESV_LINK_ID` (NUMBER) **NOT NULL** – Pk for the record
- `OFFER_ID` (NUMBER) **NOT NULL** – Key for the record.
- `CAMPAIGN_ID` (NUMBER) **NOT NULL** – Campaign id linked to the offer.
- `INACTIVE_DATE` (DATE) – Date when segment batch was inactivated.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.OCRM_RESV_STAY_OFFER_LINK.OFFER_ID **constraint** OPERA.OCRM_OFFERS.OFFER_ID (confidence 0.9)
- OPERA.OCRM_RESV_STAY_OFFER_LINK.RESV_LINK_ID **constraint** OPERA.OCRM_RESV_STAY_LINK.RESV_LINK_ID (confidence 0.9)
- OPERA.OCRM_RESV_STAY_OFFER_LINK.CAMPAIGN_ID **constraint** OPERA.OCRM_CAMPAIGNS.CAMPAIGN_ID (confidence 0.9)