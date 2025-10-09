# OPERA.DELETED_ALLOTMENT_DETAILS

## Columns
- `ALLOTMENT_DETAIL_ID` (NUMBER) **NOT NULL** – Allotment Detail unique ID.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this business block belongs to.
- `ALLOTMENT_HEADER_ID` (NUMBER) **NOT NULL** – Linked Business Block ID.
- `ALLOTMENT_DATE` (DATE) **NOT NULL** – Room Block Date.
- `ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – Room Category ID.
- `EXPORT_DATE` (DATE) – Date this record was exported.
- `INSERT_DATE` (DATE) – Date this record was created.
- `INSERT_USER` (NUMBER) – User who created this record.
- `BUSINESS_DATE` (DATE) – Business Date this change was recorded.
- `ALLOTMENT_CODE` (VARCHAR2) – Block Code of the Business Block.
- `ROOM_CLASS` (VARCHAR2) – Room Class of the booked Room Category.
- `PAYMENT_METHOD` (VARCHAR2) – Mode of payment.
- `BOOKINGMETHOD` (VARCHAR2) – Booking Method.
- `GUARANTEE_CODE` (VARCHAR2) – Guarantee Code attached to deleted Business Block.
- `UDFC06` (VARCHAR2) – User-defined character field.
- `RMS_CURRENCY` (VARCHAR2) – Rooms Currency Code.

## Synonyms
- opera (weight 4.789999999999991)