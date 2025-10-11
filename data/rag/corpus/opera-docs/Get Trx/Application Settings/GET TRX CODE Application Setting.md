# GET TRX CODE Application Setting

**Topic**: Get Trx
**Category**: Application Settings
**Source**: Get Trx\Application Settings\GET TRX CODE Application Setting.md
**Generated**: 2025-10-09T10:55:20.025Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Get Trx

---

## Documentation Content

# GET TRX CODE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/get_trx_code_param.htm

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
GET TRX CODE Application Setting

Group.  OWNERSHIP

Type.  Setting

Application.

OVOS

Description. GET Transaction Code

Internal Name. GET_TRX_CODE

Property Determination. Based on the transaction code that is selected as the GET (General Excise Tax ) transaction code, these transactions will be transferred to the Owner Account and then split up between the single/multiple owners and the property, or Revenue Pool, based on the configuration attached to the Owner Contract. But the transfer and split will only occur if the transaction code that the GET tax transaction code is being populated from, is selected as a generate for the Owner Revenue type transaction code.

Activation / Inactivation Rules. 

Available when the OPV_<version number> OPERA Vacation Ownership System license code is active.

Available Values.

Transaction Codes that have been configured as a Tax Type transaction code will be available for selection.

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

Available when the Ownership > GET / TAT Handling application function is set to Y.

Affected Areas

Menus / Screens / Fields.

Configuration > Owner Contracts > Owner Tab

Ownership > Accounts > Owner Accounts

Reports & Report Forms.

Owner Statement

Permissions.

<none>

Notes.

All of the actual GET Transaction Code postings will be separate line items on the Owner Account and is not included as part of the 7070i transaction.
