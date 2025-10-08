# OPERA.FISCAL_FOLIO_TAX

> Fiscal Folio Tax

## Columns
- `RESORT` (VARCHAR2) – Resort that this record belongs to
- `BILL_NO` (VARCHAR2) – Bill Number
- `FOLIO_TYPE` (VARCHAR2) – Folio Type
- `QUEUE_NAME` (VARCHAR2) – Queue Name
- `STATUS` (VARCHAR2) – Return Status from Fiscal Program Application (Fiscal Printer)
- `MESSAGE_TEXT` (VARCHAR2) – Return Message from Fiscal Printing Program
- `BILL_GENERATION_DATE` (VARCHAR2) – Bill Generation Date
- `TOTAL_GROSS_AMOUNT` (VARCHAR2) – Total Gross Amount returned from Fiscal Printing Program
- `TOTAL_NET_AMOUNT` (VARCHAR2) – Total Net Amount returned from Fiscal Printing Program
- `TAX1_AMT` (VARCHAR2) – Tax Amount 1 returned from Fiscal Printing Program
- `TAX2_AMT` (VARCHAR2) – Tax Amount 2 returned from Fiscal Printing Program
- `TAX3_AMT` (VARCHAR2) – Tax Amount 3 returned from Fiscal Printing Program
- `TAX4_AMT` (VARCHAR2) – Tax Amount 4 returned from Fiscal Printing Program
- `TAX5_AMT` (VARCHAR2) – Tax Amount 5 returned from Fiscal Printing Program
- `TAX6_AMT` (VARCHAR2) – Tax Amount 6 returned from Fiscal Printing Program
- `TAX7_AMT` (VARCHAR2) – Tax Amount 7 returned from Fiscal Printing Program
- `TAX8_AMT` (VARCHAR2) – Tax Amount 8 returned from Fiscal Printing Program
- `TAX9_AMT` (VARCHAR2) – Tax Amount 9 returned from Fiscal Printing Program
- `TAX10_AMT` (VARCHAR2) – Tax Amount 10 returned from Fiscal Printing Program
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `COLL_TAX3` (VARCHAR2) – Collecting Agent tax3 returned from Fiscal program
- `COLL_TAX4` (VARCHAR2) – Collecting Agent tax4 returned from Fiscal program
- `COLL_TAX5` (VARCHAR2) – Collecting Agent tax5 returned from Fiscal program
- `PAGE_NUMBER` (NUMBER) – Stores the page number within the bill generation.
- `TAX11_AMT` (VARCHAR2) – Tax Amount 11 returned from Fiscal Printing Program.
- `TAX12_AMT` (VARCHAR2) – Tax Amount 12 returned from Fiscal Printing Program.
- `TAX13_AMT` (VARCHAR2) – Tax Amount 13 returned from Fiscal Printing Program.
- `TAX14_AMT` (VARCHAR2) – Tax Amount 14 returned from Fiscal Printing Program.
- `TAX15_AMT` (VARCHAR2) – Tax Amount 15 returned from Fiscal Printing Program.
- `TAX16_AMT` (VARCHAR2) – Tax Amount 16 returned from Fiscal Printing Program.
- `TAX17_AMT` (VARCHAR2) – Tax Amount 17 returned from Fiscal Printing Program.
- `TAX18_AMT` (VARCHAR2) – Tax Amount 18 returned from Fiscal Printing Program.
- `TAX19_AMT` (VARCHAR2) – Tax Amount 19 returned from Fiscal Printing Program.
- `CHAR1` (VARCHAR2) – Character field to store response from Fiscal Program.
- `CHAR2` (VARCHAR2) – Character field to store response from Fiscal Program.
- `CHAR3` (VARCHAR2) – Character field to store response from Fiscal Program.
- `CHAR4` (VARCHAR2) – Character field to store response from Fiscal Program.
- `CHAR5` (VARCHAR2) – Character field to store response from Fiscal Program.
- `BIGCHAR1` (VARCHAR2) – Character field to store response from Fiscal Program.
- `BIGCHAR2` (VARCHAR2) – Character field to store response from Fiscal Program.
- `BIGCHAR3` (VARCHAR2) – Character field to store response from Fiscal Program.
- `BIGCHAR4` (VARCHAR2) – Character field to store response from Fiscal Program.
- `BIGCHAR5` (VARCHAR2) – Character field to store response from Fiscal Program.
- `FISCAL_BILL_GENERATION_DATE` (DATE) – Fiscal Bill Generation Date received from Fiscal device.
- `FISCAL_BILL_GENERATION_TIME` (VARCHAR2) – Fiscal Bill Generation Time received from Fiscal device.
- `SEQ_NO` (NUMBER) – Sequence number used to link back to the fiscal_folio_tax record.
- `GUID` (RAW) – Unique Row Identifier.
- `RESPONSE_ATTEMPT_NO` (NUMBER) – Stores the number of fiscal response attempts made for the folio$_tax.seq_no assigned to this record.
- `COLL_TAX1` (VARCHAR2) – Collecting Agent tax1 returned from Fiscal program
- `COLL_TAX2` (VARCHAR2) – Collecting Agent tax2 returned from Fiscal program
- `FISCAL_BILL_NO` (VARCHAR2) – Fiscal Bill Number returned from Fiscal Program
- `TAX20_AMT` (VARCHAR2) – Tax Amount 20 returned from Fiscal Printing Program.
- `PARTNER_FISCAL_FOLIO_STATUS` (VARCHAR2) – Stores the fiscal folio status for the partner system. Possible values: OFFLINE, IN PROGRESS, COMPLETED, REJECTED or WARNING.

## Synonyms
- opera (weight 4.789999999999991)