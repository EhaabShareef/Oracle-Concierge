# AR Transfer Report (artransfer with GENREPPAR.FMX)

**Topic**: Accounts Receivable
**Category**: Reports
**Source**: Accounts Receivable\Reports\AR Transfer Report (artransfer with GENREPPAR.FMX).md
**Generated**: 2025-10-09T10:55:13.625Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Accounts Receivable

---

## Documentation Content

# AR Transfer Report (artransfer with GENREPPAR.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/artransfer_help_1.htm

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
AR Transfer Report (artransfer with GENREPPAR.FMX)

Note: This report is only available when the CASHIERING>ACCOUNTS RECEIVABLES application function is set to Y.

The AR Transfer Report displays:

Folios that were settled to direct bill on the selected date.
Folios transferred from Front Office to Accounts Receivable on the selected date.
Folios that are listed on the Transfer Accruals screen (this screen appears when you select the AR>Transfer FO Data menu bar option). These folios were settled to direct bill but have not yet been transferred to AR as of the selected date. (The AR>Transfer FO Data menu bar option and this section of the AR Transfer report are available if AR>Auto Transfer Folio is set to N.)
Auditors and accounting personnel can print this report to verify and validate all transferred transactions for the day, or to have a list of all transfers to Accounts Receivable posted during a shift.

Transfer Date. Select the date of the transfers to report on. If this field is blank, the report defaults to the current business date.

Cashier Name. Type the name of the cashier to view all of the transfers that were made by them.

Owner Flag. Available when the OPV_<version number> Opera Vacation Ownership System license is active. Select the down arrow to Exclude Owner activity, display Owner Only activity, or leave the field blank to include all activity in the report output.

Note: This will include charges that have been transferred from an Owner Reservation to an Owner Account.
Report Output

The Remaining in Holding Area (Not Transferred) section is available when the AR>Auto Transfer Folios application parameter is set to N.
