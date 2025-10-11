# AR FINANCE CHARGES Application Setting

**Topic**: Accounts Receivable
**Category**: Application Settings
**Source**: Accounts Receivable\Application Settings\AR FINANCE CHARGES Application Setting.md
**Generated**: 2025-10-09T10:55:13.399Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Accounts Receivable

---

## Documentation Content

# AR FINANCE CHARGES Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/ar_finance_charges_param.htm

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
AR FINANCE CHARGES Application Setting

Group.  AR

Type. Function

Application. PMS

Description.  Activate the Automatic Generation of Finance Charges on an AR Account based on Cycle Days.

Property Determination. This feature allows a property to automatically post a flat amount or percentage finance charge based on a user-defined cycle. For determining the age of the AR balance, the “clock” starts on the date when the invoice is created. The End of Day Post AR Finance Charges procedure posts finance changes using the transaction code specified by the AR > Default Finance Charge Trn Code application setting. Each finance change levied appears on the AR account as a separate invoice. If the finance charge calculation results in a 0 amount or a negative amount, no finance invoice would be generated.

Activation / Inactivation Rules. 

<none>

Available Values.

Y- Yes

N- No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

DEFAULT FINANCE CHARGE TRN CODE

ACCOUNTS RECEIVABLE function

Affected Areas

Menus / Screens / Fields.

Configuration>Accounts Receivables>Types

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
