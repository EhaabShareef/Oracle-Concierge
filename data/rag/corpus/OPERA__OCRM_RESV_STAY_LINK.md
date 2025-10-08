# OPERA.OCRM_RESV_STAY_LINK

> This is link table between reservation and stays for the OCRM module.

## Columns
- `RESV_LINK_ID` (NUMBER) **NOT NULL** – Pk for the record
- `RESORT` (VARCHAR2) **NOT NULL** – Property to which reservation belong to.
- `RESV_NAME_ID` (NUMBER) – Local system reservation name id.
- `PMS_RESV_NAME_ID` (VARCHAR2) – Link column for stay records.
- `POS_CODE` (VARCHAR2) – Link to stay records pos code.
- `LEG_NO` (NUMBER) – Leg no of the reservation.
- `OCRM_PROFILE_ID` (NUMBER) **NOT NULL** – Link to OCRM profile id.
- `INACTIVE_DATE` (DATE) – Date when segment batch was inactivated.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `DATA_SOURCE` (VARCHAR2) – Source can be reservation(RESERVATION) or stay records(STAY).

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.OCRM_RESV_STAY_OFFER_LINK.RESV_LINK_ID **constraint** OPERA.OCRM_RESV_STAY_LINK.RESV_LINK_ID (confidence 0.9)