# Financial Transactions by Folio No. (finjrnlbytrans3 with CAS9.FMX)

**Topic**: Financial Transactions
**Category**: General
**Source**: Financial Transactions\General\Financial Transactions by Folio No. (finjrnlbytrans3 with CAS9.FMX).md
**Generated**: 2025-10-09T10:55:19.459Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Financial Transactions

---

## Documentation Content

# Financial Transactions by Folio No. (finjrnlbytrans3 with CAS9.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/finjrnlbytrans3_help.htm

---

## Summary
Provide a concise 2–5 sentence summary of the topic here.

## Behavior
List the key behaviors, constraints, or side effects.

## Navigation
Document the in-app path.

## Dependencies
List feature flags, modes, licenses, or permissions.

## Keywords
Add short, comma-separated terms.

## Notes
Add caveats, rollout tips, and warnings.

---

## Extracted Text (for reference)
Financial Transactions by Folio No. (finjrnlbytrans3 with CAS9.FMX)

The Financial Transactions by Folio No. report output lists transactions per folio created by the selected workstations during the report timeframe. The report shows only transactions that would have been visible on the folio and Billing screen and omits internal transactions.
Selection Criteria
Date Range

From Date/To Date. Enter a date range that is equal to, or less than the business date and does not exceed the maximum of 35 days.
Filter

Workstation. Select the down arrow to choose the OPERA workstation where the folio was generated.

Negative Postings Only. Select this check box to only display negative postings on the report.
Display

Supp./Ref./CC Num. Select to display any information that is entered in the Supplement or Reference fields and the Credit Card Number on the report.

Group By. Folio No. (default), Workstation, Date, Trx. Group, Trx. Subgroup.

Sort Order. Chronological (default), Workstation, Folio No.
Report Output

Date. Date the transaction took place in the short date format defined for this property.

Time. Time when the transaction occurred.

Room No. Room number that the transaction was debited/credited for.

Folio No. Folio number (bill number).

Name. Name of the guest responsible for the transaction posting.

Trn. Code. Transaction code used for the posting.

Description. Description of the transaction code.

Check No. This field is auto-filled with a check number by the End of Day process if the END OF DAY > AUTO CHECK NUMBER application parameter is set to Y. It also shows the check number for transactions entered by a POS.

Fiscal Unit Control Code. (For SE Country Code only.) The control code of the fiscal unit processing this folio.

Debit. Amount of debit to the guest's account.

Credit. Amount of credit to the guest's account. When the CASHIERING > DEFERRED TAXES application parameter is active, the package tax credit is included.

Tax Generates. Taxes that have been added to a guest's bill for this particular transaction code that was selected for the posting. The 1, 2. and 3 columns display the subtotal bucket that holds the transaction amount on which the generates are based (called the base transaction) based on the configuration of the property.

Cash ID. Cashier ID number and OPERA user name of the cashier who posted this transaction.

Supplement/Reference/Credit Card No. Column displays any information that has been entered into the Supplement and Reference fields and if a credit card was used for the transaction, then the credit card number is displayed here also.

Exp. Date. Expiration date of the credit card used for the transaction.

Receipt No. Receipt number assigned to the transaction.

User Name. User name of the person who was logged in that completed the posting.

Company Name. Company name from RESORT table - Summary section.

Property Tax ID. GENERAL > PROPERTY TAX ID application setting.

Total Number of Transactions. Total number of transactions covered by the report.

Total Number of Folios. Total number of folios covered by the report.
