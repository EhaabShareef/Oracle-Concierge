# AR USE DEBIT CREDIT Application Setting

**Topic**: Accounts Receivable
**Category**: Application Settings
**Source**: Accounts Receivable\Application Settings\AR USE DEBIT CREDIT Application Setting.md
**Generated**: 2025-10-09T10:55:13.426Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Accounts Receivable

---

## Documentation Content

# AR USE DEBIT CREDIT Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/ar_use_debit_credit_param.htm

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
AR USE DEBIT CREDIT Application Setting

Group.  AR

Type.  Parameter

Application.  PMS

Description. When printing statements, all charges will be displayed in a Debit and Credit format.  When set to Y, the checkbox 'Print Zero Balance' on the Statements screen will be checked and disabled.

Internal Name. AR_USE_DEBIT_CREDIT

Property Determination. This parameter enables the AR statement to always print all charges both debit and credit. This option will automatically default the statement to print zero balances in batch printing. When using a balance forward statement and using a running total in the Statements, this parameter should be activated so the running total for each line item on the Statement will match the again totals on the statements. If the parameter is turned on when printing a Statement, it will print in Debit and Credit format and not Amount and paid format for each line item.

Activation / Inactivation Rules. 

<none>

Available Values.

Y (Yes)

N (No)

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

ACCOUNTS RECEIVABLE function

Affected Areas

Menus / Screens / Fields.

AR>Account Maintenance>Options>Statements

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
