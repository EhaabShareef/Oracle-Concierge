# OPERA.TRACKIT_TYPES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `TI_GROUP` (VARCHAR2) **NOT NULL** – Track it Group. Example: Valet or Parcel.
- `TI_SUBGROUP` (VARCHAR2) **NOT NULL** – Track it SubGroup. Example: Location, Type or Action.
- `CODE` (VARCHAR2) **NOT NULL** – Type code.
- `DESCRIPTION` (VARCHAR2) – Description of the type code.
- `DEFAULT_YN` (VARCHAR2) – Default value for this Track It group.
- `ACTION_STATUS` (VARCHAR2) – Internal status for this action. Used for ti_subgroup='ACTION'.
- `TRACKIT_TYPES_URL` (VARCHAR2) – URL for trackit types.
- `DISPLAY_SEQUENCE` (NUMBER) – Display sequence.
- `INACTIVE_DATE` (DATE) – Date when the record was inactivated.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `MESSAGE_TEXT` (VARCHAR2) – Message to be sent to the guest, when a new trackit item is created.
- `SEND_MESSAGE_YN` (VARCHAR2) – Indicator to send a message to the guest when a new trackit item is created.

## Synonyms
- opera (weight 4.789999999999991)