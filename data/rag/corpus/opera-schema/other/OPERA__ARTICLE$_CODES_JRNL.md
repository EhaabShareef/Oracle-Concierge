# OPERA.ARTICLE$_CODES_JRNL

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `ARTICLE_ID` (NUMBER) **NOT NULL** – Internal Article ID  Sequence=article_codes_seqno.
- `ARTICLE_CODE` (VARCHAR2) **NOT NULL** – Article Code.
- `TRX_CODE` (VARCHAR2) **NOT NULL** – Transaction Code.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Description.
- `DEFAULT_PRICE` (NUMBER) – Default price for this article.
- `JRNL_OPERATION` (VARCHAR2) – Journal Flag: UPDATE, DELETE, INSERT.
- `INACTIVE_DATE` (DATE) – Date this record became inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `ORDER_BY` (NUMBER) – Display Sequence.
- `POSTIT_COLOUR` (VARCHAR2) – The button colour used in the Postit screen for this article.
- `GUID` (RAW) – Unique Row Identifier.
- `POSTIT_YN` (VARCHAR2) – Indicates whether this is a transaction generated from PostIt.

## Synonyms
- opera (weight 4.789999999999991)