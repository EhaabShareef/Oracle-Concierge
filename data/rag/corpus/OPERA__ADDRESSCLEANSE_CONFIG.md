# OPERA.ADDRESSCLEANSE_CONFIG

> This Table stores the configuration data for connecting to AddressDoctor address cleansing interface from Opera.

## Columns
- `PASSWORD` (VARCHAR2) – Password
- `CAMPAIGNID` (VARCHAR2) – Used for Account Management by AddressDoctor.
- `JOBTOKEN` (VARCHAR2) – Internal.
- `COUNTRYOFORIGIN` (VARCHAR2) – Determines the Output of Formated Address from AddressDoctor.
- `STREETWITHHNO` (VARCHAR2) – Boolean value to Indicate if Street contains House No. Internal.
- `COUNTRYTYPE` (VARCHAR2) – Controls the way the Country name is returned.
- `LINESEPARATOR` (VARCHAR2) – The Line seperator used for return address.
- `PREFERREDLANGUAGE` (VARCHAR2) – Language of the Returned address.
- `CAPITALIZATION` (VARCHAR2) – Controls casing of the address.
- `SERVICE_TYPE` (VARCHAR2) **NOT NULL** – Identifies the Address Cleansing Provider.
- `HTTPSERVER_BATCH` (VARCHAR2) – HTTP server address for the AddressDoctor webservice batch process.
- `HTTPSERVER_FAST` (VARCHAR2) – HTTP server address for the AddressDoctor webservice fast completion process.
- `HTTPACTION` (VARCHAR2) – HTTP server action of the AddressDoctor webservice.
- `HTTPACTION_BATCH` (VARCHAR2) – HTTP server action for the AddressDoctor webservice batch process.
- `HTTPACTION_FAST` (VARCHAR2) – HTTP server action for the AddressDoctor webservice fast completion process.
- `PREFERREDSCRIPT` (VARCHAR2) – Character set used for the returned address
- `FORMATWITHCOUNTRY` (VARCHAR2) – Controls if the country name is included in the formatted address.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to. If set to "_GLOBAL", this record applies for all properties belonging to the chain code listed in the CHAIN_CODE column.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `ADDRESS_IP` (VARCHAR2) – Server IP address for QAS and GB mail services.
- `ADDRESS_DOMAIN` (VARCHAR2) – Server domain for QAS and GB Mail services.
- `HTTPSERVER` (VARCHAR2) – HTTP server URL of the address lookup/cleansing services.
- `CUSTOMERID` (VARCHAR2) – Customer ID/Username for connection to address lookup/cleansing services.

## Synonyms
- opera (weight 4.789999999999991)