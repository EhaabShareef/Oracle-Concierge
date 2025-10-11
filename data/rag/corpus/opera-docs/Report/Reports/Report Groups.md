# Report Groups

**Topic**: Report
**Category**: Reports
**Source**: Report\Reports\Report Groups.md
**Generated**: 2025-10-09T10:55:25.577Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Report

---

## Documentation Content

# Report Groups

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/report_groups.htm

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
Report Groups

To create or edit Report Groups, select Configuration>Setup>Report Setup>Report Groups to display the Report Group screen.
Grid

Report Group. Name of the report group.

Description. Description of the new report group.

Report Type. The report group type. Examples include Label, Procedure, or Report.

C. A green, vertical bar here indicates that the reports under this specific Report Group are visible in Miscellaneous>Reports.
Report Group Breakdown

The following report groups are system integrated groups and cannot be deleted.

Name

Displays in Setup

Displays in Front End

Applications Used In

Notes

Account

X

X

S&C, ORS

 

Accounts Receivable Folio

X

 

PMS

 

Accounts Receivable Reminders and Statements

X

 

PMS

 

Accounts Receivable Statements

X

 

PMS

 

Activity

X

X

S&C, ORS

 

Alerts

X

X

PMS

 

Arrival

X

X

PMS

 

Business Blocks

X

X

PMS, S&C, ORS

 

Business Block Contracts

X

 

PMS, S&C

Available when the Blocks>Business Block Contracts application parameter is set to Y. Only the following reports are supported in this group:

sample_grmres_sales_std.rep

rep_individual_postcon.rep

sample_beo_1column.rep

sample_beo_2column.rep

sample_beo_2column_fb.rep

rep_express_beo.rep

rep_cont_merge.fmx (when customized using sample_cont_merge.rtf with BI Publisher)

Catering

X

X

S&C

 

Check Exchange Receipt

X

 

PMS

 

Commission

X

 

PMS

 

Commission Check

X

 

PMS

 

Confirmation Letter

X

 

PMS, ORS

 

Comp Accounting

X

X

PMS

 

Contacts

X

X

S&C, ORS

 

Credit Card Receipt

X

 

PMS

 

Currency Exchange Receipt

X

 

PMS

 

Dashboard

X

X

PMS

 

Deposit Receipt

X

 

PMS, S&C

 

End of Day

X

 

PMS

 

End of Day Procedures

X

X

PMS

 

Events

X

X

PMS, S&C

 

Expense Folio

X

 

PMS

 

FIT Contract

X

X

ORS

 

Folios

X

 

PMS

 

Group Folio

X

 

PMS

 

Internal Reports

X

 

PMS, S&C, ORS

 

Labels

X

X

PMS

 

Mailings for Guests

X

 

PMS

 

Mailings for Guests

X

 

PMS

 

Messages

X

 

PMS

 

ORS/OCIS General

X

X

ORS

 

Ownership

X

X

OVOS

 

Owner Statements

X

 

OVOS

 

OWSC

X

 

PMS, S&C, ORS

Meeting Rooms on the Web.
Available when the WCS_<version number> Webservices Sales & Catering or WCC_<version number> Webservices Conference Center license is active.

Paid-Out Receipt

X

 

PMS

 

Passerby Folio

X

 

PMS

 

Payment Receipt

X

 

PMS

 

Registration Cards

X

 

PMS

 

Resources

X

X

S&C

 

SFA

X

X

S&C, ORS

 

*Shift Reports

X

X

PMS, ORS

 

Utilities

X

X

PMS, S&C

 

Vouchers

X

X

PMS, ORS

 

*Can't be edited at all

 

Adding or Editing Report Groups

Provide the following information in the New Report Group or Edit report Group screen and select the Save button.

Report Group. When adding a report group, enter the name of the report group, but the field cannot be changed when editing a group. Report Group names are limited to a maximum of 30 characters.

Description. Manually enter the description for the report group.

Type. Select the type of report to assign to the group.

Display in Misc. Reports. Select the down arrow to decide if the report will display in Miscellaneous>Reports.

Application. Select the check boxes next to the applications the report applies to.
Buttons

Watermark. Select this button to configure the folio copy legend watermark for the current report group. Available for the Folios, Accounts Receivable Folios, Post It Folios, and Passerby Folios report groups when the Cashiering>Folio Copy Legend application setting is set to W. See Watermark Configuration for details.

See Also

Report Setup
Using Reports
Shift Reports
