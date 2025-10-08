# OPERA.SOCIAL_MEDIA_SETUP

## Columns
- `SOCIAL_MEDIA_PG_ID` (NUMBER) **NOT NULL** – Key to identify the social media configuration for the posting.
- `SOCIAL_NETWORK` (VARCHAR2) **NOT NULL** – Name of the Social Network like Facebook, Twitter etc.
- `POST_TO_PAGE` (VARCHAR2) **NOT NULL** – Name of the page to which a message can be posted.
- `POST_TO_EMAIL` (VARCHAR2) – Email linked to the page to which a message will be posted.
- `RESORT` (VARCHAR2) **NOT NULL** – Property to which the record belong to.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `INACTIVE_DATE` (DATE) – The date the record was inactivated.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.

## Synonyms
- opera (weight 4.789999999999991)