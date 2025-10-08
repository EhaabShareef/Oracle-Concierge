# OPERA.FINANCIAL_ARHC_REP

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `TRX_NO` (NUMBER) **NOT NULL** – Primary key of this table. Inherited from Financial_Tranasctions.
- `FOLIO_NO` (NUMBER) – Internal representation of Folio Number. This is a sequence generated whenever a folio window is created.
- `TRX_DATE` (DATE) **NOT NULL** – The date on which the transaction gets posted.
- `TRX_CODE` (VARCHAR2) **NOT NULL** – Transaction code against which this transaction is posted.
- `AR_NUMBER` (NUMBER) – Internal Number to link with an AR Account.
- `RESV_NAME_ID` (NUMBER) – Number which indicates which guest this posting belongs to. This is an internal representation of a guest.
- `INVOICE_NO` (NUMBER) – Internal Number to signify the Invoice Number.
- `SETTLEMENT_FLAG` (VARCHAR2) – Flag to distinguish between the type of DB (Direct Bill) transactions:  [M]ain or [A]djust.
- `IND_ADJUSTMENT_YN` (VARCHAR2) – Specifies whether the transaction is an adjustment or not.
- `TAX_ELEMENTS` (VARCHAR2) – In case of inclusive taxes, this stores all the taxes, Flat, UDFs.
- `COMPRESSED_YN` (VARCHAR2) – Indication of whether the invoice is Compressed or not.
- `AR_STATE` (VARCHAR2) – The state of the AR Account. H for Holding, O for Open, C for Close..
- `AR_LED_CREDIT` (NUMBER) – Credit amount on Accounts receivable.
- `GUEST_ACCOUNT_CREDIT` (NUMBER) – Credit amount on the guest account.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that updated the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was updated.
- `AR_LED_DEBIT` (NUMBER) – Debit amount on accounts receivable.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `DEP_LED_CREDIT` (NUMBER) – Maintain Deposit Ledger Credit.
- `INH_CREDIT` (NUMBER) – Inter Hotel Credit to the Other Property involved in Cross Property Posting.
- `INVOICE_TYPE` (VARCHAR2) – To identify whether the invoice is of passerby type or regular.  It puts P for passerby invoice, and O for old balances.

## Synonyms
- opera (weight 4.789999999999991)