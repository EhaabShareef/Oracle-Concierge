# OPERA.SOCIAL_MEDIA_POSTINGS_TEMP

## Columns
- `SOCIAL_NETWORK` (VARCHAR2) **NOT NULL** – Name of the Social Network like Facebook, Twitter etc.
- `POST_CODE` (VARCHAR2) **NOT NULL** – The unique code associated with the message posted.
- `POSTED_TO_PAGE` (VARCHAR2) – Name of the page to which a message was posted.
- `POSTED_BY_USER` (NUMBER) – The User ID, who posted the message.
- `POST_SEQUENCE` (NUMBER) **NOT NULL** – The Sequence in which the message was posted.
- `POSTED_MESSAGE` (VARCHAR2) – The message posted to the network page.
- `POSTED_DATE` (DATE) – The date when the message was posted.
- `POSTED_TO_EMAIL` (VARCHAR2) – Email linked to the page to which a message was posted.

## Synonyms
- opera (weight 4.789999999999991)