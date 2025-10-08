# OPERA.RESERVATION_PREFERENCES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that this record belongs to
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Internal Reservation number
- `PREFERENCE_ID` (NUMBER) **NOT NULL** – Internal Id of the preference
- `PREFERENCE_TYPE` (VARCHAR2) **NOT NULL** – Preference Type of the preference used
- `PREFERENCE` (VARCHAR2) **NOT NULL** – Preference code
- `COMMENTS` (VARCHAR2) – May indicate which special_requests are returnable or not-returnable.
- `INSERT_ACTION_INSTANCE_ID` (NUMBER) – Internal used.
- `DML_SEQ_NO` (NUMBER) – Internal
- `SOURCE` (VARCHAR2) – Stores the internal/external system that created this record.
- `INSERT_USER` (NUMBER) – The user that created the record
- `INSERT_DATE` (DATE) – Date created
- `UPDATE_USER` (NUMBER) – The user that last updated the record
- `UPDATE_DATE` (DATE) – Date last updated
- `EXTERNAL_PREFERENCE_ID` (VARCHAR2) – Unique ID in External System.
- `TRANSPORT_CODE` (VARCHAR2) – Transportation Code.
- `BASED_ON_RULE` (VARCHAR2) – Resv. Auto Attach Rule Code that added this Preference.
- `PRE_ARRIVAL_DT` (DATE) – This date flags if and when the record was added from pre-arrival screen.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESERVATION_PREFERENCES.RESORT **constraint** OPERA.RESERVATION_NAME.RESORT (confidence 0.9)
- OPERA.RESERVATION_PREFERENCES.RESV_NAME_ID **constraint** OPERA.RESERVATION_NAME.RESV_NAME_ID (confidence 0.9)
- OPERA.RESERVATION_PREFERENCES.RESORT **constraint** OPERA.RESV_AUTO_ATTACH_RULES.RESORT (confidence 0.9)
- OPERA.RESERVATION_PREFERENCES.BASED_ON_RULE **constraint** OPERA.RESV_AUTO_ATTACH_RULES.RULE_CODE (confidence 0.9)