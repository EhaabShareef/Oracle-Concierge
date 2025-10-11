# PRINT DCC RECEIPT Application Setting

**Topic**: Print
**Category**: Application Settings
**Source**: Print\Application Settings\PRINT DCC RECEIPT Application Setting.md
**Generated**: 2025-10-09T10:55:24.250Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Print

---

## Documentation Content

# PRINT DCC RECEIPT Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/print_dcc_receipt_param.htm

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
PRINT DCC RECEIPT Application Setting

Group. CASHIERING

Type. Settings

Application.

PMS

S&C

OVOS

Description. Parameter Values of DO NOT PRINT.

Internal Name. PRINT_DCC_RECEIPT

Property Determination. When the OPP_DCC add-on License is active and there is an active MPG CCW IFC License Code, this setting displays and has these values:

DO NOT PRINT - There will be no receipt printed at the time a successful DCCExchangeRate transaction is conducted.
ALWAYS PRINT - There will be a receipt always printed at the time a successful DCCExchangeRate transaction is conducted.
ASK TO PRINT - A message will be displayed asking if you would like to print a receipt at the time a successful DCCExchangeRate transaction is conducted.
The guest is required to Opt In/Opt Out per credit card settlement when the DCCExchangeRate response contains a foreign currency code, rate, and amount for the pending settlement.

Activation / Inactivation Rules. 

MPG license

Available Values.

DO NOT PRINT (Never print a receipt)

ASK TO PRINT (Ask the user whether or not to print a receipt)

ALWAYS PRINT (Always Print a Receipt)

Add On Licenses/Country Specifics.

 

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Cashiering>Payment

Cashiering>Cashier Functions>Deposits

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

<none>
