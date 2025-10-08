# OPERA.DELETED_ALLOTMENT_SNAPSHOT

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this Business Block belongs to.
- `ALLOTMENT_HEADER_ID` (NUMBER) **NOT NULL** – Linked Business Block ID.
- `ROOM_CATEGORY` (VARCHAR2) – Room Category ID.
- `EXPORT_DATE` (DATE) – Date this record was exported.
- `BUSINESS_DATE` (DATE) – Business Date this change was recorded.
- `INSERT_DATE` (DATE) – Date this record was created.
- `INSERT_USER` (NUMBER) – User who created this record.
- `PAYMENT_METHOD` (VARCHAR2) – Mode of payment.
- `BOOKINGMETHOD` (VARCHAR2) – Booking Method.
- `GUARANTEE_CODE` (VARCHAR2) – Guarantee Code attached to deleted Business Block.
- `UDFC06` (VARCHAR2) – User-defined character field.
- `RMS_CURRENCY` (VARCHAR2) – Rooms Currency Code.
- `GUID` (RAW) – Unique Row Identifier.
- `SNAPSHOT_TYPE` (VARCHAR2) – Snapshot Type: [Forecast]
- `ALLOTMENT_DATE` (DATE) **NOT NULL** – Room Block Date.
- `ALLOTMENT_CODE` (VARCHAR2) – Block Code of the Business Block.
- `ROOM_CLASS` (VARCHAR2) – Room Class of the booked Room Category.

## Synonyms
- opera (weight 4.789999999999991)