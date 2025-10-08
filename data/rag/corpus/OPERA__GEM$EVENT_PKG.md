# OPERA.GEM$EVENT_PKG

## Columns
- `PKG_ID` (NUMBER) **NOT NULL** – GEM_EVENT_PKG_SEQNO
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `BOOK_ID` (NUMBER) **NOT NULL** – Business Block ID
- `PKG_CODE` (VARCHAR2) – Package Code
- `PKG_NAME` (VARCHAR2) – Package Name
- `DURATION` (NUMBER) – Duration in Days
- `TOTAL_REVENUE` (NUMBER) – Total Revenue
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `EXPECTED_ATTENDEES` (NUMBER) – Expected Attendees
- `GUARANTEED_ATTENDEES` (NUMBER) – Guranteed Attendees
- `ACTUAL_ATTENDEES` (NUMBER) – Actual Attendees
- `ATTENDEES_CHANGEABLE_YN` (VARCHAR2) – Package attendees can be changed if Y.
- `PRICE_CODE` (VARCHAR2) – Package price code copied from configuration.
- `PRICE_CODE_DESC` (VARCHAR2) – Package price code description copied from configuration.
- `PKG_PRICE_ID` (NUMBER) – Package price ID copied from configuration.
- `PKG_RESORT` (VARCHAR2) – Originating Property Code for the Catering Package.
- `GROUP_ID` (NUMBER) – GroupID/ProgrammeID to be added to all events in this package when parameter COMBINE_PACKAGE_EVENTS_IN_BEO is ON.
- `INACTIVE_DATE` (DATE) – The date this record was inactivated.
- `FLAT_YN` (VARCHAR2) – Indicates if the package is sold at a flat price for included events independent of attendees.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GEM$EVENT_PKG_REVENUE.PKG_ID **constraint** OPERA.GEM$EVENT_PKG.PKG_ID (confidence 0.9)