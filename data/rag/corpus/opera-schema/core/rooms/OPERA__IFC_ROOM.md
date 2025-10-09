# OPERA.IFC_ROOM

## Columns
- `RESORT` (VARCHAR2) – Property code the record was created in
- `TYPE` (VARCHAR2) – Line Type
- `BASE_LINE` (VARCHAR2) – Base Line
- `XLAT_ID` (VARCHAR2) – Translation Table Id. as defined in the IFC_CTRL table
- `MASK` (VARCHAR2) – Individual room settings
- `STAT` (VARCHAR2) – Individual Status flags
- `VIP` (VARCHAR2) – VIP Status
- `NAME` (VARCHAR2) – Last name of guest
- `LANGUAGE` (VARCHAR2) – Language of guest
- `DATA_1` (VARCHAR2) – Internally used by IFC
- `DATA_2` (VARCHAR2) – Internally used by IFC
- `DATA_3` (VARCHAR2) – Internally used by IFC
- `DATA_4` (VARCHAR2) – Internally used by IFC
- `DATA_5` (VARCHAR2) – Internally used by IFC
- `DATA_6` (VARCHAR2) – Internally used by IFC
- `DATA_7` (VARCHAR2) – Internally used by IFC
- `DATA_8` (VARCHAR2) – Internally used by IFC
- `DATA_9` (VARCHAR2) – Internally used by IFC
- `VN_SETUP` (VARCHAR2) – Virtual Number setup
- `INSERT_USER` (VARCHAR2) – User who created the record
- `INSERT_DATE` (DATE) – System Date/Time when record was created.
- `UPDATE_USER` (VARCHAR2) – User who last update the record.
- `UPDATE_DATE` (DATE) – System Date/Time when record was last updated
- `INACTIVE_DATE` (DATE) – Date when the room was inactivated
- `INACTIVE_YN` (VARCHAR2) – Flag to indicate that the record is inactive
- `EXTN_YN` (VARCHAR2) – Identifies the line as an extension.
- `MANDATORY_YN` (VARCHAR2) – Identifies whether the extension is mandatory or not.
- `GUID` (RAW) – Unique Row Identifier.  Setting it to default
- `ROOM_NUM` (VARCHAR2) – Front Office Room Number
- `LINE_NUM` (VARCHAR2) – External System's extension number
- `PATH_ID` (NUMBER) – This is the value used in Interfaces to map  to a Resort Code.
- `SEQUENCE` (NUMBER) – Used for ordering the codes on the form

## Synonyms
- opera (weight 4.789999999999991)