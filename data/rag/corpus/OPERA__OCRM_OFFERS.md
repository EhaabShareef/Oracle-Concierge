# OPERA.OCRM_OFFERS

## Columns
- `OFFER_ID` (NUMBER) **NOT NULL** – Key for the record.
- `OFFER_TYPE` (VARCHAR2) **NOT NULL** – Type of offer attached to the campaign.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `INACTIVE_DATE` (DATE) – Date when records was inactivated.
- `CAMPAIGN_ID` (NUMBER) **NOT NULL** – Campaign id linked to the offer.
- `RESORT` (VARCHAR2) – Property code for the offer.
- `PROMOTION_CODE` (VARCHAR2) – Promotion code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.OCRM_RESV_STAY_OFFER_LINK.OFFER_ID **constraint** OPERA.OCRM_OFFERS.OFFER_ID (confidence 0.9)
- OPERA.OCRM_OFFERS.CAMPAIGN_ID **constraint** OPERA.OCRM_CAMPAIGNS.CAMPAIGN_ID (confidence 0.9)