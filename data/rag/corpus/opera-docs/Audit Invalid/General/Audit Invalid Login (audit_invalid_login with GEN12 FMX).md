# Audit Invalid Login (audit invalid login with GEN12 FMX)

**Topic**: Audit Invalid
**Category**: General
**Source**: Audit Invalid\General\Audit Invalid Login (audit_invalid_login with GEN12 FMX).md
**Generated**: 2025-10-09T10:55:14.460Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Audit Invalid

---

## Documentation Content

# Audit Invalid Login (audit_invalid_login with GEN12 FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/audit_invalid_login_help.htm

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
Audit Invalid Login (audit_invalid_login with GEN12 FMX)

The Audit Invalid Login report shows the user name, the date and time, the workstation, and the user log action description for invalid login attempts, that is, attempts to access OPERA with an invalid user ID and/or an invalid password.
Selection Criteria

Activity Date

From Date/To Date. Enter the start date and end date of the period to report. The default is today's system date. The To Date must be less than or equal to the system date.

Filter

Activity By. Select the down arrow to choose the user IDs and/or user groups to report invalid logins. If you select a user group, the report will filter on all users in that user group.

If you leave this field blank, the report will include invalid login attempts that used a user name that did not exist in the time period covered by the report. For example, if user TOM attempted to login with TOMM, this invalid login attempt will be included in the report. Notice that the report will show a -1 in the User column for invalid user name records. The Action column will show the invalid user name that was entered.

Text. Enter a text string to filter on those user log entries that contain that string in the action description.

Sort Order. Select the down arrow to choose from the sort order options: Date (default), Time, Time Descending, User, Action Type, Description.
Report Output

User. If you leave the User field blank when defining filters for the report, the report will include invalid login attempts that used a user name that did not exist in the time period covered by the report. For example, if user TOM attempted to login with TOMM, this invalid login attempt will be included in the report. The report will show a -1 in the User column for invalid user name records. The Action column will show the invalid user name that was entered (e.g., "User Name : TOMM attempted to login with invalid UserName/Password.")

Date & Time. Date and time of the invalid login attempt.

Workstation. Workstation ID from which the invalid login attempt was made.

Action. User Activity Log action entry for the invalid login attempt.
