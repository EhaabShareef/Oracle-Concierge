# OPERA.LEAD_DESTINATION

## Columns
- `LEAD_ID` (NUMBER) **NOT NULL** – Referral Lead ID.
- `LEAD_RESORT` (VARCHAR2) **NOT NULL** – Property Code that referred this Lead.
- `LEAD_DESTINATION` (VARCHAR2) **NOT NULL** – Property Code of the Lead Destination.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `DESTINATION_DESC` (VARCHAR2) – Lead Referral Property Name.
- `DESTINATION_LOCATION` (VARCHAR2) – Lead Referral Property City and State.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.LEAD_DESTINATION.LEAD_ID **constraint** OPERA.ALLOTMENT$HEADER.ALLOTMENT_HEADER_ID (confidence 0.9)
- OPERA.LEAD_DESTINATION.LEAD_RESORT **constraint** OPERA.ALLOTMENT$HEADER.RESORT (confidence 0.9)