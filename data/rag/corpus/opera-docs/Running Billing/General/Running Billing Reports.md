# Running Billing Reports

**Topic**: Running Billing
**Category**: General
**Source**: Running Billing\General\Running Billing Reports.md
**Generated**: 2025-10-09T10:55:26.715Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Running Billing

---

## Documentation Content

# Running Billing Reports

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/running_billing_reports.htm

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
Running Billing Reports

The following property billing reports can be run in OPMS/OCIS interfaced environment:

OPMS Summary Award Points Transaction

Run this report to view a summary of award points transactions for a membership type and award type within a defined date range.

OPMS Points Earning

Run this report to view the points earned for a membership type and revenue group within a defined date range.

OPMS Redemption

Run this report to view the points redeemed for a membership type and award type within a defined date range.

Before you can access these reports, you must verify the following prerequisites are met:

The Membership > MEMBERSHIP BILLING application parameter is set to Y (Setup > Application Settings).

The Membership > MEMBERSHIP BILLING REPORT permission is granted to your user (Setup > Configuration > Setup > User Configuration > Users).

In PMS, go to Miscellaneous > Memberships > Billing Reports.
Under the Select Reports section, select from one of three reports: OPMS Summary Award Points Transaction, OPMS Points Earning or OPMS Redemption.
Under the Reports Parameters section, complete the following parameters as required for each report:

Fields

Description

From Date/To Date

Select the Calendar tool and choose a from and to date for the date range.

Membership Type

Select a membership type.

Award

Select a membership award.

Revenue Group (OPMS Points Earning only)

Select a revenue group.

Under the Report Destinations section, select the output type for the report. The following options are available:

Print

Select the Printer Name down arrow and choose a printer.

File

Select to output the report to a PDF file. You can also select the XML option to output the report to an XML file.

Email

Enter the email address to send the report to.

Fax

Enter the number you want to fax the report to.

Select Submit to finish the report. You can also select Preview to see the report before outputting it to a destination.
