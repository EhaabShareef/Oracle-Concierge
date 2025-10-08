# OPERA.APPLICATION_USER_GROUPINGS

## Columns
- `APP_USER_ID_MEMBER` (NUMBER) **NOT NULL** – ID of either member of a group or proxy of a user.
- `PROXY_OF_APP_USER_ID_YN` (VARCHAR2) **NOT NULL** – Designator whether this this is a membership or a proxy relationship.
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `APP_USER_ID` (NUMBER) **NOT NULL** – Stores User ID and Group Id. This field used with Application User table.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.APPLICATION_USER_GROUPINGS.APP_USER_ID **constraint** OPERA.APPLICATION$_USER.APP_USER_ID (confidence 0.9)
- OPERA.APPLICATION_USER_GROUPINGS.APP_USER_ID_MEMBER **constraint** OPERA.APPLICATION$_USER.APP_USER_ID (confidence 0.9)