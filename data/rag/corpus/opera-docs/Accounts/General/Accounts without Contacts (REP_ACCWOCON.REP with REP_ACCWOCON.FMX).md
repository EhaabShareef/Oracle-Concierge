# Accounts without Contacts (REP ACCWOCON.REP with REP ACCWOCON.FMX)

**Topic**: Accounts
**Category**: General
**Source**: Accounts\General\Accounts without Contacts (REP_ACCWOCON.REP with REP_ACCWOCON.FMX).md
**Generated**: 2025-10-09T10:55:13.381Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Accounts

---

## Documentation Content

# Accounts without Contacts (REP_ACCWOCON.REP with REP_ACCWOCON.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/rep_accwocon_help.htm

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
Accounts without Contacts (REP_ACCWOCON.REP with REP_ACCWOCON.FMX)

The report identifies Accounts that do not have any Contacts attached. The report should be used as occasional audit report to maintain the integrity of the system and to clean up incomplete or duplicated information in the Sales & Catering system.

Note: This report requires that the user be granted the ACCOUNT PRINT permission in the selected property to run the report. Also, the Property LOV in this report is further limited by the properties to which the user has the appropriate access granted.
Selection Criteria

Creation Date Range. Select a To and From date between which the account was created.

Account Owner. Will filter by PRIMARY account owner .

City. Enter the name of a city where the account is located.

Account Type. Select one or all account types

Active. Return only active accounts.

Inactive. Return only inactive accounts.

Both. Return both active and inactive accounts.
Report Data

The report will print the Account name followed by the account owner in the subsequent line. The report is sorted by creation order.
