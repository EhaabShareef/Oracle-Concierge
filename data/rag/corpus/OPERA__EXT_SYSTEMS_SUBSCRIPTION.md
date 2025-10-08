# OPERA.EXT_SYSTEMS_SUBSCRIPTION

## Columns
- `SUP_SYSTEM` (VARCHAR2) **NOT NULL** – Publisher for the business events
- `SUP_RESORT` (VARCHAR2) **NOT NULL** – Publisher for property
- `SUBSCRIBER` (VARCHAR2) **NOT NULL** – External system who receives the business events

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EXT_SYSTEMS_SUBSCRIPTION.SUBSCRIBER **constraint** OPERA.EXT_SYSTEMS.CODE (confidence 0.9)