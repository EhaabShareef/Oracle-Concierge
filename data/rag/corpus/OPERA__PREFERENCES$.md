# OPERA.PREFERENCES$

## Columns
- `PREFERENCE_TYPE` (VARCHAR2) **NOT NULL** – Type in which the Preference Belongs.
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `DESCRIPTION` (VARCHAR2) – Description of the Preference.
- `CRS_PREFERENCE_YN` (VARCHAR2) – Whether this Preference is used in CRS Module or not.
- `ORDER_BY` (NUMBER) – The display sequence  of the Preferences.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `PREFERENCE_SEQ_ID` (NUMBER) – Preference Sequence Id.
- `CAN_DELETE_YN` (VARCHAR2)
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `CORPORATE_YN` (VARCHAR2) – Indicates if the preference is configured as Global in ORS.
- `OWS_ALLOWED_YN` (VARCHAR2) – Indicates if the preference is exposed in OWS Lookup queries.
- `AMENITY_YN` (VARCHAR2) – Indicates if a special request is an Amenity. Used in SPG Transformation functionality.
- `ROOM_ASSIGNMENT_VALUE` (NUMBER) – Room assignment value.
- `PREFERENCE_ATTRIBUTE` (VARCHAR2) – Preference Attribute.
- `HOUSEKEEPING_YN` (VARCHAR2) – Indicated if this floor preference is used for task assignments broken out by floor.
- `PREFERENCE_SUB_TYPE` (VARCHAR2) – Preference Sub Type.
- `SOURCE` (VARCHAR2) – Marsha Source.
- `PREFERENCE` (VARCHAR2) **NOT NULL** – Preference Code. Part of the Primary Key.
- `SEND_DELETE_REQUEST_YN` (VARCHAR2) – Indicates delete preference request should be to central system instead of deleting the preference from profile.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.PREFERENCE_MAPPING.MAPPED_PREFERENCE **constraint** OPERA.PREFERENCES$.PREFERENCE (confidence 0.9)
- OPERA.HK_YCHOICE_CONFIG_HDR.HK_YCHOICE_SPECIAL_ID **constraint** OPERA.PREFERENCES$.PREFERENCE_SEQ_ID (confidence 0.9)
- OPERA.RESERVATION_FEATURES.PREFERENCE_SEQ_ID **constraint** OPERA.PREFERENCES$.PREFERENCE_SEQ_ID (confidence 0.9)
- OPERA.RESORT_TRANSPORTATION_PREFS.PREFERENCES_SEQ_ID **constraint** OPERA.PREFERENCES$.PREFERENCE_SEQ_ID (confidence 0.9)
- OPERA.RESORT_AMENITY_LEVEL_LINKS.AMENITY_SEQ_ID **constraint** OPERA.PREFERENCES$.PREFERENCE_SEQ_ID (confidence 0.9)
- OPERA.ROOM_PREFERENCES.PREFERENCE_SEQ_ID **constraint** OPERA.PREFERENCES$.PREFERENCE_SEQ_ID (confidence 0.9)
- OPERA.HK_ASSIGNMENT_CREDIT_RULES.PREFERENCE_SEQ_ID **constraint** OPERA.PREFERENCES$.PREFERENCE_SEQ_ID (confidence 0.9)
- OPERA.PREFERENCE_MAPPING.PREFERENCE **constraint** OPERA.PREFERENCES$.PREFERENCE (confidence 0.9)
- OPERA.PREFERENCE_MAPPING.PREFERENCE_TYPE **constraint** OPERA.PREFERENCES$.PREFERENCE_TYPE (confidence 0.9)
- OPERA.PREFERENCE_MAPPING.RESORT **constraint** OPERA.PREFERENCES$.RESORT (confidence 0.9)
- OPERA.PREFERENCE_MAPPING.MAPPED_PREFERENCE_RESORT **constraint** OPERA.PREFERENCES$.RESORT (confidence 0.9)
- OPERA.PREFERENCE_MAPPING.MAPPED_PREFERENCE_TYPE **constraint** OPERA.PREFERENCES$.PREFERENCE_TYPE (confidence 0.9)
- OPERA.PREFERENCE_MAPPING.CHAIN_CODE **constraint** OPERA.PREFERENCES$.CHAIN_CODE (confidence 0.9)
- OPERA.PREFERENCES$.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)