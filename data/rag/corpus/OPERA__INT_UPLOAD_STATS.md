# OPERA.INT_UPLOAD_STATS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property code
- `MESSAGE_TYPE` (VARCHAR2) **NOT NULL** – Type of message logged (i.e Profile)
- `UPLOAD_DATE` (DATE) **NOT NULL** – Date for which message was logged
- `STAGE` (NUMBER) – Number of messages staged
- `SUCCESS` (NUMBER) – Number of successful messages
- `FAIL` (NUMBER) – Number of failed messages
- `MATCHES_FOUND` (NUMBER) – Number of profiles staged because of matches found
- `INVALID` (NUMBER) – Number of profiles staged because of invalid data
- `MERGED` (NUMBER) – Number of automatic merged profiles
- `NEW_PROFILE` (NUMBER) – Number of new profiles created
- `OTHER` (NUMBER) – Number of profiles that do not fall on the other categories

## Synonyms
- opera (weight 4.789999999999991)