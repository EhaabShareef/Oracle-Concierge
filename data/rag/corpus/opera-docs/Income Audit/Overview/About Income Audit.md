# About Income Audit

**Topic**: Income Audit
**Category**: Overview
**Source**: Income Audit\Overview\About Income Audit.md
**Generated**: 2025-10-09T10:55:20.738Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Income Audit

---

## Documentation Content

# About Income Audit

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/about_income_audit.htm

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
About Income Audit

The Income Audit allows a property to roll a business date while leaving it open to handle new charges, adjustments and corrections as if these transactions occurred during that business day. This allows a controller or income auditor to go back into a day, look at the charges for guests still in-house, make adjustments, and then run final reports. Once a guest is checked out, the charges cannot be changed by the income auditor.

The End of Day Sequence procedures such as Arrivals Not Checked-In, Departures Not Checked Out, Automatic Closure of Open Cashiers, Weather and Notes, and Roll the Business Date etc. will run before the Income Audit in the same order as the current End of Day Sequence regardless of whether or not the property uses this feature.

Example: An auditor can start the audit at 2:01 am on Saturday, post room and tax for Friday, roll the business date so any new charges will be posted to Saturday and then run the interim reports. On Monday, the income auditor can view the reports and make any necessary changes to the revenues, paid outs, etc. for guests. The final reports will then be run on Monday that will include any adjustments the End of Day Sequence or income auditor has made to Friday’s income.

Use the Income Audit option by setting the System Configuration>Application Settings>End of Day>Income Audit (Activate the function to the close of business to take place at another time other than during the middle of the night. The roll of business date happens as normal, statistics and associated reports will not be produced until the audit has been completed.) function to Y. The following option displays from the End of Day menu to display a list of the open dates.

Each date has the option of choosing In House Search, Passerby and Close Day. The least recent open business date also has a Close Day option. Here you can make corrections and adjustments if the Audit Date has not been closed.

The Application Settings>End of Day>Income Audit Cashier ID (Cashier ID for the Income Audit Postings) setting allows an employee the use of the Income Audit as the Night Audit Cashier ID allows the use of the End of Day Sequence.

The End of Day>Income Audit user permission allows the user to run the Income Audit. The Income Audit menu item is grayed out if the user does not have the Income Auditor permission.
Income Audit Process

A business date can be rolled in the End of Day Sequence so that new transactions will be charged to the new business date.
Rolling the business date will cause the business date to match the current system date.
The End of Day Sequence or Income Auditor can print interim reports and audit any business day that has not yet been closed.
Adjustments, corrections and new charges can be made to checked in guests on any open date using the Income Audit.
The Income Auditor can verify charges, make changes to transactions and then close the business date.
The business dates must be closed in sequence.
Closing of a date by the Income Auditor produces the Final Reports.

See Also

In House Search
Passerby
End of Day
Print Final Reports
