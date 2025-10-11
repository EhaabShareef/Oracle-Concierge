# Financial Transactions by Tax Type (finjrnlbytax with GEN1.FMX)

**Topic**: Financial Transactions
**Category**: General
**Source**: Financial Transactions\General\Financial Transactions by Tax Type (finjrnlbytax with GEN1.FMX).md
**Generated**: 2025-10-09T10:55:19.460Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Financial Transactions

---

## Documentation Content

# Financial Transactions by Tax Type (finjrnlbytax with GEN1.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/finjrnlbytax_help.htm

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
Financial Transactions by Tax Type (finjrnlbytax with GEN1.FMX)

The report displays each transaction posted for the dates selected.  This report is different from other financial transaction reports in that it is intended to display the Taxes posted.  The output groups by the Tax Transaction Code and then subgroups by the Transaction Code the Tax is attached.  If there was a posting without a Tax Transaction code attached, these are grouped together under ‘No Tax’.

If you post an advanced bill for future days and the transaction is configured with exclusive tax the tax postings for all days will be posted with the current business date. However, the 'master/revenue' transactions will be posted for the days they will be consumed. This means the report output can have values in the ‘Tax’ Column, while the 'Net' and 'Gross' columns will be empty.  The same would be true when the Transaction is displayed on the correct day, the Tax column will be empty since it was previously accounted for on the day the Advance Bill was run.

When the application parameter Cashiering>Deferred Taxes is active, transaction codes are allowed to be configured as Deferred.  When a posting is made against a transaction code, any exclusive taxes would not be posted but would be posted when checking out the reservation.  For those properties that have VAT, setting this parameter active will defer the calculation of the taxes on the guest’s bill until the guest checks out.

When transaction codes are used with multiple tax generates, the total for the columns net and gross can no longer be taken as they will hold duplicate values.
Report Output

When transactions are transferred from room to room, the Room Class for the transaction will not be updated if the transaction was transferred to a different room with a different room class.
