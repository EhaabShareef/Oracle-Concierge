# AR Trace (artraces with GEN1.FMX)

**Topic**: Accounts Receivable
**Category**: General
**Source**: Accounts Receivable\General\AR Trace (artraces with GEN1.FMX).md
**Generated**: 2025-10-09T10:55:13.558Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Accounts Receivable

---

## Documentation Content

# AR Trace (artraces with GEN1.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/artraces_help.htm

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
AR Trace (artraces with GEN1.FMX)

Note: This report is only available when the CASHIERING>ACCOUNTS RECEIVABLES application function is set to Y.

The AR Traces Report displays messages that notify the Accounting department staff of actions they are expected to take. Credit managers and accounting personnel can print this report as a "tickler file" or billing reminder task sheet. The user can select a date that a trace is due in order to ensure the action is met.
Date Range

From Date. Enter the beginning date for the date range to populate the AR Traces on the report output. By default, the current business date is populated. If the value is removed and the field is blank, then the current business date will be used as the From Date filter.

To Date. Enter the end date for the date range to populate the AR Traces on the report output. By default, the current business date is populated. If the value is removed and the field is blank, then the current business date will be used as the To Date filter.
Filter

Owner Flag. Available when the OPV_<version number> OPERA Vacation Ownership license is active, select the down arrow to choose to Exclude Owner or show Owner Only in the report output. By default, the field is blank, which will include Owner AR Traces in the report output.
Report Output

Account No. Number assigned to the AR Account.

Account Name. Name and address attached to the AR Account.

Trace Date. Business date when action needs to be taken on the trace.

Trace Text. Description of the action to be taken for the trace.

Resolved Date. Business date when the trace was resolved.
