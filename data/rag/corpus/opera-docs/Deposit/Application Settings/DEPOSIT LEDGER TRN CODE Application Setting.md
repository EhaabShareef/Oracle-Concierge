# DEPOSIT LEDGER TRN CODE Application Setting

**Topic**: Deposit
**Category**: Application Settings
**Source**: Deposit\Application Settings\DEPOSIT LEDGER TRN CODE Application Setting.md
**Generated**: 2025-10-09T10:55:18.155Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Deposit

---

## Documentation Content

# DEPOSIT LEDGER TRN CODE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/deposit_led_trx_code_param.htm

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
DEPOSIT LEDGER TRN CODE Application Setting

Group.  Cashiering

Type.  Setting

Application.  PMS

Description.  Internal Transaction Code used to Transfer Deposit Balances from the Deposit Ledger to the Guest Ledger at the Time of Check In.

Internal Name. DEPOSIT_LED_TRX_CODE

Property Determination. Transaction Code set here is used to Transfer Deposit Balances from the Deposit Ledger to the Guest Ledger at the Time of Check In.

Activation / Inactivation Rules. 

OPP_ <version number> OPERA Property Management System license must be active.

Available Values.

All transaction codes associated to a "Payment" group, marked as "Manual Posting" = N, "Front Office Payments" = N, "A/R Payments" = N  "Deposit Payment" = N, "In House Payment" = N, "In House Sales" = N, and "In House Deposit" = N.

 

Note: This value cannot be changed if a financial transaction exists with the value. But if the transaction code that is selected for this application setting is changed on the transaction code screen by the Change Code in whole system right-click option, this value will be automatically updated.

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

<none>

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

Transaction codes that are selected for anything besides internal use or Others on the Transaction Code Edit form, can't be selected for this application setting.
