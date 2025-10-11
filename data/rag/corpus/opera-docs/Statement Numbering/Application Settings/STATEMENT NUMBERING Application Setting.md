# STATEMENT NUMBERING Application Setting

**Topic**: Statement Numbering
**Category**: Application Settings
**Source**: Statement Numbering\Application Settings\STATEMENT NUMBERING Application Setting.md
**Generated**: 2025-10-09T10:55:27.568Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Statement Numbering

---

## Documentation Content

# STATEMENT NUMBERING Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/statement_numbering_param.htm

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
STATEMENT NUMBERING Application Setting

Group.  AR

Type.  Function

Application.  PMS

Description.  All printed AR statements will get a unique Statement number assigned and invoices printed on the statement can be identified as associated with the statement. The property must use a statement report that is based on the sample_statement_numbering report when implementing the AR Statement Numbering feature. All the AR account types must have this statement report configured on the account type setup in configuration accessed via Configuration>AR>AR account types.

Property Determination.  Allows the property to easily see invoices that are included in each statement and to search and manage invoices by statement number.

When Statement Numbering is set to Y, and AR Use Debit Credit is set to N:

For an AR account that does not have any invoices without a statement number and no payments, if the user chooses to Print/Preview the statement, no statement will be generated because there are no new invoices to be displayed on the statement.
For an AR account that does not have any invoices without a statement number but that does have open payments, if the user chooses to Print/Preview the statement, the statement will be generated displaying only the open payments. The printed copy will have a statement number but no statement number will be assigned to the payment transactions. If, in addition to open payments, if there are any applied payments on the AR account and the user chooses the Print Zero Balance check box on the Statement screen, then the applied payments will also be included in the statement.
When Statement Numbering is set to Y, and AR Use Debit Credit is set to Y:

For an AR account that does not have any invoices without a statement number and no payments, if the user chooses to Print/Preview the statement, no statement will be generated because there are no new invoices to be displayed on the statement.
For an AR account that does not have any invoices without a statement number but that does have open or applied payments, if the user chooses to Print/Preview the statement, the statement will be generated displaying all payments because the Print Zero Balance check box  on the Statement screen is selected by default and grayed out.
When Statement Numbering is set to Y and General>Stream Reporting is set to Y, and the sample_statement_numbering report is used for statement printing for all AR account types:

Following completion of stream printing, if you answer Yes to the prompt "Did the statement(s) print successfully?" statement numbers will be inserted and displayed for the selected invoices on the Account Maintenance screen and on the Statement History screen. If you answer No to the prompt, statement numbers will not be inserted and displayed for the selected invoices on the Account Maintenance screen and on the Statement History screen.

Activation / Inactivation Rules. 

<none>

Available Values.

Y (Yes)

N (No) Default

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

AR>Account Maintenance>Options>Statement

 

AR>Account Maintenance>Options>Account Setup

 

AR>Batch Processing>Statements

 

AR>Account Maintenance>AR Account Search

Reports & Report Forms.

ar_statement

sample_statement_numbering

Permissions.

AR>UNLINK

Other Areas.

<none>
