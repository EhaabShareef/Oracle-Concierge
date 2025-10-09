# OPERA.LM_RESOURCE_FEATURES

## Columns
- `RES_ID` (VARCHAR2) **NOT NULL** – Resource ID.
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `FEATURE_TYPE` (VARCHAR2) **NOT NULL**
- `FEATURE` (VARCHAR2) **NOT NULL** – Feature Code.
- `INACTIVE_DATE` (DATE) – The date this record was made inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – The user that created the record.
- `INSERT_USER` (NUMBER) **NOT NULL** – The created date of the record.
- `ORDER_BY` (NUMBER) – The display sequence.
- `UPDATE_DATE` (DATE) **NOT NULL** – The modified date of the record.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `LEVEL0_10` (NUMBER) **NOT NULL** – Indicates the feature level of the Resource. Eg.  Experiance feature for a Therapist can be between 0 (No experience) to 10 (Very Experienced).

## Synonyms
- opera (weight 4.789999999999991)