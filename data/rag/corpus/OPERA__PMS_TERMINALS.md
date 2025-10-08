# OPERA.PMS_TERMINALS

## Columns
- `STATION_ID` (VARCHAR2) **NOT NULL** – Workstation ID.
- `C_C_INTERFACE_SETUP_ID` (NUMBER) – Credit card Setup ID attached to the workstation.
- `STATION_NAME` (VARCHAR2) – Workstation name
- `LAST_LOGGED_USER` (VARCHAR2) – Last logged user into the workstation
- `LAST_LOGIN_TIME` (DATE) – Last login time for the selected workstation
- `C_C_READER_ATTACHED_YN` (VARCHAR2) – Indicates if this workstation has a CC reader attached.
- `DESCRIPTION` (VARCHAR2) – Description of the workstation
- `DOMAIN_PRINTER_STATION_ID` (VARCHAR2) – Domain workstation for print tasks
- `FISCAL_PRINTER_ATTACHED_YN` (VARCHAR2) – Fiscal Printer Attached Y/N
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `FISCAL_UNIT_SERIAL_NUMBER` (VARCHAR2) – Serial number of the Fiscal Printer Unit.
- `C_C_READER_DEVICE_ID` (NUMBER) – Device ID of the CC Reader type that is attached to this workstation.
- `SOFTWARE_ID` (VARCHAR2) – Version No. of the reader device software, as assigned by the device manufacturer. This value applies to all workstations that have this reader device ID attached.
- `ELECTRONIC_SIGNATURE_DEVICE_YN` (VARCHAR2) – Indicates if this workstation has an ESD device attached.
- `ESD_NO` (VARCHAR2) – Number associated to the workstation that has the Fiscal device (ESD) is attached.
- `CHIP_PIN_DEVICE_ATTACHED_YN` (VARCHAR2) – If a Chip and Pin device is attached to this workstation, then �Y� otherwise �N�.
- `UPC_SCANNER_ATTACHED_YN` (VARCHAR2) – UPC Scanner is attached Y/N.
- `CASH_REGISTER_ID` (VARCHAR2) – The Cash Register ID assigned to OPERA workstations.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.PMS_TERMINALS.CHAIN_CODE **constraint** OPERA.CREDIT_CARD_READER_DEVICES.CHAIN_CODE (confidence 0.9)
- OPERA.WORKSTATION_PRINTERS.STATION_ID **constraint** OPERA.PMS_TERMINALS.STATION_ID (confidence 0.9)
- OPERA.WORKSTATION_PRINTERS.CHAIN_CODE **constraint** OPERA.PMS_TERMINALS.CHAIN_CODE (confidence 0.9)
- OPERA.PMS_TERMINALS.C_C_READER_DEVICE_ID **constraint** OPERA.CREDIT_CARD_READER_DEVICES.C_C_READER_DEVICE_ID (confidence 0.9)