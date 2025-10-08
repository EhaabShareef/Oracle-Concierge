# OPERA.RESORT_SERVICE_REQUESTS

## Columns
- `SERVICE_REQUEST_ID` (NUMBER) **NOT NULL** – Sequence generated no, Identifier for service request.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `SERVICE_REQUEST_CODE` (VARCHAR2) **NOT NULL** – Service request classification code.
- `STATUS` (VARCHAR2) **NOT NULL** – Status of service request, possible values: OPEN, PENDING FOLLOW UP, CLOSED
- `RESV_NAME_ID` (NUMBER) – Associated Reservation ID.
- `NAME_ID` (NUMBER) – Associated profile ID.
- `ROOM` (VARCHAR2) – Room number for checked in guest.
- `DEPT_ID` (VARCHAR2) **NOT NULL** – Assigned department code.
- `OPENED_BY_USER` (NUMBER) – User ID who opened this service request.
- `PRIORITY` (VARCHAR2) – Pre-defined priority level of service request.
- `COMMENTS` (VARCHAR2) – Description of the service request.
- `GUARANTEED_BY` (VARCHAR2) – Name of the hotel employee, who guaranteed this Service Request completion.
- `COMPLETION_ACTION_TAKEN` (VARCHAR2) – Description of the action for completion.
- `GUEST_CONTACT_METHOD` (VARCHAR2) – Communication method picked from guest profile.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `CLOSE_DESCRIPTION` (VARCHAR2) – Followed up, Description.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `CLOSED_BY_USER_NAME` (VARCHAR2) – Name of the hotel employee, who closed this Service Request.
- `CLOSE_BUSINESS_DATE_TIME` (DATE) – The business date this service request was closed.
- `CLOSED_BY_USER` (NUMBER) – User ID who closed this service request.
- `OPEN_BUSINESS_DATE_TIME` (DATE) **NOT NULL** – The business date this service request was created.
- `COMPLETION_BUSINESS_DATE_TIME` (DATE) – The business date this service request was completed.

## Synonyms
- opera (weight 4.789999999999991)