# OPERA.TEMP_APP_USER_GRP

> Temporary table contains deleted or inserted rows in the table APPLICATION_USER_GROUPINGS, so the table USER_RESORT_ACCESS can be updated accordingly.

## Columns
- `APP_USER_ID` (NUMBER) – Temporary APPLICATION_USER_GROUPINGS.APP_USER_ID.
- `ACTION` (VARCHAR2) – Action type: INSERT or DELETE.
- `APP_USER_ID_MEMBER` (NUMBER) – Temporary APPLICATION_USER_GROUPINGS.APP_USER_ID_MEMBER.

## Synonyms
- opera (weight 4.789999999999991)