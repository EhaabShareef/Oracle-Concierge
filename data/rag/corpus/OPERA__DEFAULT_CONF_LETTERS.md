# OPERA.DEFAULT_CONF_LETTERS

## Columns
- `OWNER_RESORT` (VARCHAR2) **NOT NULL** – Indicates the property this record belongs to.
- `RESORT` (VARCHAR2) **NOT NULL** – Can be _GLOBAL when OWNER_RESORT = ORS
- `COMPANY_CONF_LETTER_ID` (NUMBER) – Confirmation Letter to be used when the Reservation is made for a Company.
- `CONTACT_CONF_LETTER_ID` (NUMBER) – Confirmation Letter to be used when the Reservation is made for a Contact.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.
- `GROUP_CONF_LETTER_ID` (NUMBER) – Confirmation Letter to be used when the Reservation is made for a Group.
- `SOURCE_CONF_LETTER_ID` (NUMBER) – Confirmation Letter to be used when the Reservation is made for a Source.
- `GUEST_CONF_LETTER_ID` (NUMBER) – Confirmation Letter to be used when the Reservation is made for an Individual.
- `AGENT_CONF_LETTER_ID` (NUMBER) – Confirmation Letter to be used when the Reservation is made for an Agent.

## Synonyms
- opera (weight 4.789999999999991)