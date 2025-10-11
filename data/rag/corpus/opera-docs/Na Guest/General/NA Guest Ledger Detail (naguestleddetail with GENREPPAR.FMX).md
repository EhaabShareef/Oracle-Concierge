# NA Guest Ledger Detail (naguestleddetail with GENREPPAR.FMX)

**Topic**: Na Guest
**Category**: General
**Source**: Na Guest\General\NA Guest Ledger Detail (naguestleddetail with GENREPPAR.FMX).md
**Generated**: 2025-10-09T10:55:22.373Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Na Guest

---

## Documentation Content

# NA Guest Ledger Detail (naguestleddetail with GENREPPAR.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/naguestleddetail_help.htm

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
NA Guest Ledger Detail (naguestleddetail with GENREPPAR.FMX)

The NA Guest Ledger Detail Report displays a breakdown of a guest’s total bill into Room Charges, Other Charges, Credits, and the current balance on each guest account. This breakdown takes into consideration comp windows for those properties using comp accounting with their guest ledger.
Report Output

The Room Charges column on the report will display room charges that have been generated during End of Day processing or manually posted on the guest folio.  Room Charges include amounts posted to those transaction codes that are marked as Lodging.  Other Charges will include all other charges posted on the folio.

The Credit column will display total credits or payments paid.  The Balance is the balance of each folio.  The Guest Total for Closing Balance will match the Balance Total figure on the trial_balance report and the Closing Balance on the gl_trial_balance report.

When the application parameter Cashiering>Open Folio is active, an additional column will be displayed for Folio Status.
