# OPERA.CATERING_EXTERNAL_REFERENCES

## Columns
- `CATERING_EVENT_ID` (NUMBER) **NOT NULL** – OPERA Event ID.
- `EXT_CATERING_EVENT_ID` (VARCHAR2) – External system catering event ID.
- `EXCHANGE_YN` (VARCHAR2) – Allow exchange of the Catering Event.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `RESORT` (VARCHAR2) **NOT NULL** – The OPERA property this Event belongs to.
- `INTERFACE_ID` (VARCHAR2) **NOT NULL** – The Interface ID of the system which sent/received the Catering Event.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.CATERING_EXTERNAL_REFERENCES.CATERING_EVENT_ID **constraint** OPERA.GEM$EVENT.EVENT_ID (confidence 0.9)