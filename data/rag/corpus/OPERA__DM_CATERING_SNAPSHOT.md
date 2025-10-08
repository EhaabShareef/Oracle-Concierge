# OPERA.DM_CATERING_SNAPSHOT

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `BOOK_ID` (NUMBER) **NOT NULL** – Allotment Header ID.
- `STATUS_CHANGE_DATE` (DATE) **NOT NULL** – Date the catering status was changed.
- `CURRENT_CAT_STATUS` (VARCHAR2) **NOT NULL** – Current Catering Status at business block level.
- `PRIOR_CAT_STATUS` (VARCHAR2) – Prior Catering Status at business block level.
- `REVENUE_TYPE` (VARCHAR2) **NOT NULL** – Catering Revenue Type.
- `ATTENDEES` (NUMBER) – Total Attendees from coverable events on date of status change.
- `PKG_REVENUE_YN` (VARCHAR2) **NOT NULL** – Specifies if the revenue is generated from catering packages.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who inserted the record.
- `DM_PROCESSED` (DATE) – Stores the date this record has been processed by DataMart
- `DM_PROCESSED_YN` (VARCHAR2) – Indicates if the record has been processed by Datamart Processor.
- `REVENUE` (NUMBER) – Catering revenue of all events under the current business block excluding Lost and Cancel events.

## Synonyms
- opera (weight 4.789999999999991)