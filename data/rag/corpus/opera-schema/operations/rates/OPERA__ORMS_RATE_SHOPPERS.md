# OPERA.ORMS_RATE_SHOPPERS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Opera Property Code.
- `SHOPPER_CODE` (VARCHAR2) **NOT NULL** – User Defined Rate Shopper Code.
- `SHOPPER_NAME` (VARCHAR2) **NOT NULL** – User entered Rate Shopper company name.
- `ACTIVE_YN` (VARCHAR2) **NOT NULL** – At a time only one Rate Shopper can be active.  This is exclusive or flag.
- `SERVICE_URL` (VARCHAR2) – Webservice URL for the Rate Shopper service.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `USER_PASSWORD` (VARCHAR2) – Encrypted Password, which identify the hotel in Rate Shopper webservice.
- `RESORT_ID` (VARCHAR2) – Rate Shopper tool issued property ID.
- `RATESHOPPER_URL` (VARCHAR2) – URL for the Rate Shopper service.
- `USER_NAME` (VARCHAR2) – User name, which identify the hotel in Rate Shopper webservice.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ORMS_RATE_SHOPPER_SCH.RESORT **constraint** OPERA.ORMS_RATE_SHOPPERS.RESORT (confidence 0.9)
- OPERA.ORMS_RATE_SHOPPER_SCH.SHOPPER_CODE **constraint** OPERA.ORMS_RATE_SHOPPERS.SHOPPER_CODE (confidence 0.9)