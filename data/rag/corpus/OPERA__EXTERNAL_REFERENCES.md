# OPERA.EXTERNAL_REFERENCES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Reservation Name ID.
- `EXTERNAL_REFERENCE_TYPE` (VARCHAR2) **NOT NULL** – Type of external reference depending from what external system the number was passed.
- `EXTERNAL_REFERENCE` (VARCHAR2) **NOT NULL** – Identifies the source from which the reservation originated.
- `EXTERNAL_LEG_NO` (NUMBER) – Reservation leg number for itinerary reservations.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPPER_EXTERNAL_REFERENCE` (VARCHAR2) – External reference stored in upper case.
- `MANUAL_YN` (VARCHAR2) – Indicates whether the external reference was manually created in Opera.
- `EXTERNAL_STATUS` (VARCHAR2) – Status of the reservation in the external system, 'C' -> Cancelled, value NULL or 'A' -> 'Active'.
- `EXT_CANCELLATION_NO` (VARCHAR2) – Cancellation number received from the external system.
- `REVISION_TOKEN` (VARCHAR2) – Indicates the revision of information provided by an external system that this record corresponds to. This will be used to keep information consistent between OPERA and the external system.

## Synonyms
- opera (weight 4.789999999999991)