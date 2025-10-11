# AR CHARGES TRANSFER Application Setting

**Topic**: Accounts Receivable
**Category**: Application Settings
**Source**: Accounts Receivable\Application Settings\AR CHARGES TRANSFER Application Setting.md
**Generated**: 2025-10-09T10:55:13.396Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Accounts Receivable

---

## Documentation Content

# AR CHARGES TRANSFER Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/ar_postings_transfer_param.htm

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
AR CHARGES TRANSFER Application Setting

Group.  AR

Type.  Parameter

Application.  PMS

Description.  Enables the transfer of one or more selected charges from a selected AR account to another AR account. The "source" AR account's balance is decreased by the amount transferred to the "target" AR account. The charges appear on the target invoice associated with the same transaction codes as on the source invoice.

Internal Name. AR_POSTINGS_TRANSFER

Property Determination. Transferred charges can be applied to an existing AR account or to a new AR account, and to an existing invoice (except for new AR accounts) or to a new invoice.

Activation / Inactivation Rules. 

To activate this feature, the AR>No Modify application parameter must be set to N and the Cashiering>Folio No Reprint application parameter must be set to N.

Available Values.

Y- Yes

N- No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

AR>Account Maintenance>Invoice Details

 

Reports & Report Forms.

<none>

Permissions.

AR>AR Postings Transfer

Other Areas.

<none>
