# OPERA.SOCIAL_MEDIA_POSTINGS

## Columns
- `SOCIAL_MEDIA_PG_ID` (NUMBER) **NOT NULL** – Key to link to setup table for social media.
- `SOCIAL_NETWORK` (VARCHAR2) **NOT NULL** – Name of the Social Network like Facebook, Twitter etc.
- `POST_CODE` (VARCHAR2) **NOT NULL** – The unique code associated with the message posted. 
- `POSTED_TO_PAGE` (VARCHAR2) – Name of the page to which a message can be posted.
- `POSTED_TO_EMAIL` (VARCHAR2) – Email linked to the page to which a message will be posted.
- `POSTED_MESSAGE` (VARCHAR2) – The message posted to the network page.
- `POSTED_DATE` (DATE) – The date when the message was posted.
- `POSTED_BY_USER` (NUMBER) – The User ID, who posted the message.
- `RESORT` (VARCHAR2) **NOT NULL** – Property to which the record belong to.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `INACTIVE_DATE` (DATE) – The date the record was inactivated.
- `POST_SEQUENCE` (NUMBER) **NOT NULL** – The Sequence in which the message was posted.

## Synonyms
- opera (weight 4.789999999999991)