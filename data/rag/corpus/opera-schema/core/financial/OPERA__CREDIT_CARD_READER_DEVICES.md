# OPERA.CREDIT_CARD_READER_DEVICES

## Columns
- `C_C_READER_DEVICE_ID` (NUMBER) **NOT NULL** – Number that uniquely identifies every record in this table.
- `DESCRIPTION` (VARCHAR2) – Description of the Credit Card Swiper Device
- `TRACK_2_SEPERATOR` (VARCHAR2) – Character to be used as Track2 Separator.
- `EXPY_DATE_START_CHARACTER` (VARCHAR2) – Character that will denote the start of Expiry Date.
- `NAME_SEPERATOR` (VARCHAR2) – Character to be used as Guest Name separator.
- `END_OF_TRACK_SEPERATOR` (VARCHAR2) – Character to be used as End of Track Separator.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `SECURE_DEVICE_YN` (VARCHAR2) – Indicates if this device supports encryption of swiped card information.
- `ADDITIONAL_INFO_SEPARATOR` (VARCHAR2) – Additional Info Delimiter.
- `KSN_FIELD_POSITION` (NUMBER) – The ordinal number of the position that holds the KSN.
- `ET1_FIELD_POSITION` (NUMBER) – The ordinal number of the position that holds the ET1.
- `ET2_FIELD_POSITION` (NUMBER) – The ordinal number of the position that holds the ET2.
- `SOFTWARE_ID` (VARCHAR2) – Version No. of the reader device software, as assigned by the device manufacturer. This value applies to all the workstations that have this reader device ID attached.
- `ADDITIONAL_INFO_END_SEPARATOR` (VARCHAR2) – Additional Info End Delimiter.
- `ADDITIONAL_INFO_FORMAT_TYPE` (VARCHAR2) – Stores the Format Type of the additional field information.
- `ENCRYPTION_FORMAT_CODE` (VARCHAR2) – A code assigned by the vendor for the encrypted data format of the swiped information.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.PMS_TERMINALS.CHAIN_CODE **constraint** OPERA.CREDIT_CARD_READER_DEVICES.CHAIN_CODE (confidence 0.9)
- OPERA.PMS_TERMINALS.C_C_READER_DEVICE_ID **constraint** OPERA.CREDIT_CARD_READER_DEVICES.C_C_READER_DEVICE_ID (confidence 0.9)