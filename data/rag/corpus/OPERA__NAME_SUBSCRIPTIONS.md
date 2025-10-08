# OPERA.NAME_SUBSCRIPTIONS

## Columns
- `NAME_ID` (NUMBER) **NOT NULL** – The PK of Profile.
- `DATABASE_ID` (VARCHAR2) **NOT NULL** – The ID of the external Database.
- `DISTRIBUTE_YN` (VARCHAR2) – Indicates if the profile should be distributed to the external database.
- `FORCE_YN` (VARCHAR2) – Indicates if profile distribution should be forced.
- `LAST_DISTRIBUTE_DATE` (DATE) – The data when profile was last distributed.
- `LAST_ACTIVITY_DATE` (DATE) – The date when there was last activity on the profile.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The User that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `INACTIVE_DATE` (DATE) – The date when record was made inactive.
- `ALLOW_DUPLICATE_YN` (VARCHAR2)
- `QUERY_CODE` (VARCHAR2) – Indicates name of query which created the subscription.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.
- `PENDING_ACTION` (NUMBER) – Indicates action is pending for queque. It can take values 1,2,4
- `DATABASE_NAME_ID` (VARCHAR2) – The profile ID of the profile at the external Database.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.NAME_SUBSCRIPTIONS.NAME_ID **constraint** OPERA.NAME.NAME_ID (confidence 0.9)
- OPERA.NAME_SUBSCRIPTIONS.DATABASE_ID **constraint** OPERA.DATABASES.DATABASE_ID (confidence 0.9)