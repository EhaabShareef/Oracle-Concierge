# OPERA.ACT_DB_ONHOLD_ITEMS

## Columns
- `GUEST_NAME_ID` (NUMBER) **NOT NULL** – Opera profile id.
- `GUEST_FULL_NAME` (VARCHAR2) – Guest full name.
- `TYPE` (VARCHAR2) **NOT NULL** – Activity type.
- `DESCRIPTION` (VARCHAR2) – Description
- `BEGIN_DATE` (DATE) – Activity begin date
- `BEGIN_TIME` (VARCHAR2) – Activity begin time
- `END_DATE` (DATE) – Activity end date.
- `END_TIME` (VARCHAR2) – Activity end time.
- `PERSONS` (NUMBER) – Number of persons.
- `AMOUNT` (NUMBER) – Amount for the activity.
- `NOTES` (VARCHAR2) – Notes.
- `ACTIVITY_ID` (NUMBER) **NOT NULL** – Activity id-Used for storing the arraylist's index. Only for internal purpose.

## Synonyms
- opera (weight 4.789999999999991)