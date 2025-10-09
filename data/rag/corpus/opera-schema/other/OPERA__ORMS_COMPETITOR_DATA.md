# OPERA.ORMS_COMPETITOR_DATA

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `SHOPPER_CODE` (VARCHAR2) **NOT NULL** – Shopper Code.
- `COMPETITOR_RESORT` (VARCHAR2) **NOT NULL** – Competitor Property Code.
- `TRAVELSITE_CODE` (VARCHAR2) **NOT NULL** – Travel Site Code (e.g. Expedia, Travelocity etc.).
- `ARRIVAL_DATE` (DATE) **NOT NULL** – Date guest is arriving on.
- `LOS` (NUMBER) **NOT NULL** – No. of nights guest is staying (Currently this is hardcoded 1).
- `TRAVELSITE_RATE_CODE` (VARCHAR2) **NOT NULL** – Rate Code configured on Travel Site.
- `TRAVELSITE_ROOMTYPE_CODE` (VARCHAR2) **NOT NULL** – Room Type configured on  Travel Site.
- `AVAILABILITY_STATUS` (VARCHAR2) **NOT NULL** – Availability Status (C-Closed and A-Available).
- `AMOUNT_1` (NUMBER) – Amount for 1 Adult.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ORMS_COMPETITOR_DATA.RESORT **constraint** OPERA.ORMS_COMPETITOR_TRAVELSITES.RESORT (confidence 0.9)
- OPERA.ORMS_COMPETITOR_DATA.SHOPPER_CODE **constraint** OPERA.ORMS_COMPETITOR_TRAVELSITES.SHOPPER_CODE (confidence 0.9)
- OPERA.ORMS_COMPETITOR_DATA.COMPETITOR_RESORT **constraint** OPERA.ORMS_COMPETITOR_TRAVELSITES.COMPETITOR_RESORT (confidence 0.9)
- OPERA.ORMS_COMPETITOR_DATA.TRAVELSITE_CODE **constraint** OPERA.ORMS_COMPETITOR_TRAVELSITES.TRAVELSITE_CODE (confidence 0.9)