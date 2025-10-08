# OPERA.FOLIO$_TYPE

## Columns
- `FISCAL_PRINTING_YN` (VARCHAR2) – Identifies if the folio type will generate fiscal folio.
- `RESORT` (VARCHAR2) – Property this record belongs to.
- `FOLIO_TYPE` (VARCHAR2) – Name for the Folio Type
- `NAME_TAX_TYPE` (VARCHAR2) – Name Tax Type used for this folio type
- `CL_FLAG` (VARCHAR2) – whether this folio type is used for City Ledger bills or not
- `NATIONALITY_FLAG` (VARCHAR2) – whether this record is used for Local national or foreigner
- `LOCAL_CURR_FLAG` (VARCHAR2) – whether this folio type is used for any bills generated with local currency or any other currency
- `TAX_NO_FLAG` (VARCHAR2) – Folio type is used for profiles which have a tax number or not.
- `CREDIT_FLAG` (VARCHAR2) – folio type used for Credit bills or not
- `ALLOW_CONVERT_YN` (VARCHAR2) – Folio type used for Converting the Folios
- `CONVERT_FOLIO_TYPE` (VARCHAR2) – Folio Type that will be converted to
- `ALLOW_COMPRESS_YN` (VARCHAR2) – Folio to be use for compress bills
- `ALLOW_CREDITBILL_YN` (VARCHAR2) – Allow Credit Bill
- `FOLIO_NAME` (VARCHAR2) – name of the folio report to be used for this folio type for Reservation Bills
- `ARFOLIO_NAME` (VARCHAR2) – name of the folio which is used for bills generated in A/R
- `PASSERBYFOLIO_NAME` (VARCHAR2) – name of the passerby folio used for bills generated from Passerby
- `QUEUE_NAME` (VARCHAR2) – Queue name which will be used for generating the starting bill numbers
- `COMPRESS_YN` (VARCHAR2)
- `FISCAL_YN` (VARCHAR2)
- `FISCAL_PROGRAM_NAME` (VARCHAR2) – Fiscal Executable Program Name (without filepath)
- `COLUMN_SEPARATOR` (VARCHAR2) – Column Separator to be used when creating XML file for Fiscal Printing.
- `MANUAL_FOLIO_PRINT_TASK` (VARCHAR2) – Indicates if the folio type has a manual folio print task associated.
- `CURR_ACTION_ID` (NUMBER) – Action ID to identify the action on the Folio Type.
- `GUEST_TYPE` (NUMBER) – Type of guest, e.g. Individual, Professional, etc. Valid Greek Country.
- `TRX_SERVICE_TYPE` (VARCHAR2) – Identify the service type of transaction. Added for Greece.
- `CORRECTION_FOLIO_YN` (VARCHAR2) – Identify the correction folio type. Added for Greece.
- `DEBIT_FLAG` (VARCHAR2) – Identifies if the folio_type is a debit folio. [Y/N]
- `DEPOSIT_FOLIO_YN` (VARCHAR2) – Identifies if this folio type is a deposit folio type.
- `CORRECTION_HEADER_YN` (VARCHAR2) – Identifies if this folio type is used for folio header correction.
- `SIMPLE_FOLIO_YN` (VARCHAR2) – Identifies if this folio type is a simple folio type.
- `INTERNAL_BILL_YN` (VARCHAR2) – Internal bill that will be solely used for accounting purposes on barter agreements and interim billing amongst hotels which belong to the same owner.
- `WORKING_DOCS_YN` (VARCHAR2) – Used only for Information and Pro-forma folios.
- `DIRECT_BILL_YN` (VARCHAR2) – Folio type related to Direct Bill / City Ledger settlements.
- `SUPPL_FOLIO_YN` (VARCHAR2) – Identifies if this folio type is used for a Supplemental Folio, which is an additional folio to an existing folio.
- `ORIG_FOLIO_STAY_DETAILS_YN` (VARCHAR2) – Indicates if this folio type will display stay details of the original folio.  Used for Credit Bills and Supplemental folios.
- `ALLOW_DIFF_PROFILE` (VARCHAR2) – This column is used to allow (or) disallow different profile when generating Credit/Debit bill.
- `ASSOCIATED_CREDIT_FOLIO_TYPE` (VARCHAR2) – Stores the Linked / Associated Credit Folio Type.
- `DOCUMENT_CODE` (VARCHAR2) – Unique Document Code
- `PRINT_FOLIO_YN` (VARCHAR2) – Identifies if the settlements using this folio type will print a paper folio.
- `CUSTOM_ON_PROF_ATTRIBUTES_YN` (VARCHAR2) – If "Y", OPERA calls an API to consider the folio type based on attributes of the payee / company / TA / guest profiles of the guest.

## Synonyms
- opera (weight 4.789999999999991)