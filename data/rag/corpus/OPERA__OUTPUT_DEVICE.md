# OPERA.OUTPUT_DEVICE

## Columns
- `OUTPUT_DEVICE` (VARCHAR2) **NOT NULL** – The primary key for this table.
- `OUTPUT_TYPE` (VARCHAR2) **NOT NULL** – The type of output device.
- `DESCRIPTION` (VARCHAR2) – A description of this record.
- `PHYSICAL_DEVICE` (VARCHAR2) **NOT NULL** – The physical device name. (used for informational purposes only).
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `DEVICE_MODE` (VARCHAR2) – Printing mode e.g. CHARACTER or BITMAP.
- `START_BILL_NO` (NUMBER) – Starting Bill No for the Printer. Used in Latin American Countries which will setup use_document_no parameter to Y.
- `FOLIO_PRINTER_YN` (VARCHAR2) – Indicator if the printer used to print only Folios.
- `PAPERSIZE` (VARCHAR2) – Specifies Printer's Papersize: A4, Letter, Legal.
- `TRAY_EMULATION` (VARCHAR2) – Escape sequences for the Printer tray emulation.
- `RESORT` (VARCHAR2) – Properties to which the printer belongs to.  Can be null if this printer will be used for all properties or comma delimited for if used in multiple properties.
- `BILL_NO_PREFIX` (VARCHAR2) – Prefix for starting Bill No starting character compenent entered in Start_bill_no for Turkey requirements.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `ALERT_YN` (VARCHAR2) – Use current printer for printing alerts.
- `QUEUE_NAME` (VARCHAR2) – The queue name to send output to. (used for informational purposes only).
- `PRINT_SERVER` (VARCHAR2) – Machine name of the print server. Applicable in Thin client environment.
- `SPOOLER_FILENAME` (VARCHAR2) – The name of the spooler to send output to. (used for informational purposes only).
- `SHELL_COMMAND` (VARCHAR2) – The shell command to run for this output device.  Two parameters "!FILE!" and "!REF!" are replaced.
- `DEVICE_DRIVER` (VARCHAR2) – Printer driver / report type. In thin client it would always be PDF for BITMAP reports.In fat client, if we leave this blank for a BITMAP report, it would create a .pcl file. If you mention PDF, it would create pdf file.

## Synonyms
- opera (weight 4.789999999999991)