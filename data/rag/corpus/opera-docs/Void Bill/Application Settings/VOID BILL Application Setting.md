# VOID BILL Application Setting

**Topic**: Void Bill
**Category**: Application Settings
**Source**: Void Bill\Application Settings\VOID BILL Application Setting.md
**Generated**: 2025-10-09T10:55:28.872Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Void Bill

---

## Documentation Content

# VOID BILL Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/void_bill_param.htm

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
VOID BILL Application Setting

Group.  CASHIERING

Type.  Parameter

Application.  PMS

Description.  Void Bill Functionality.

Property Determination. Do you want the ability to void a previously created folio? This feature allows you to void an entire bill's contents and bill number in the event a bill was erroneously created. This will allow you to repost and create a new bill.

Activation / Inactivation Rules. 

<none>

Available Values.

Y (Yes)

N (No)

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

This application parameter, in turn, can be enabled only if the Cashiering > Folio No Reprint application parameter is set to Y.

Affected Areas

Menus / Screens / Fields.

Cashiering > Billing > Options > Void Bill

 

Cashiering > Cashier Functions > Folio History > Void Bill

Reports & Report Forms.

<none>

Permissions.

VOID BILL

Other Areas.

Following are some guidelines for using the Void Folio feature.

A bill can be voided only on the same business date as when it was created.

A bill can be voided only if it has not been moved to AR transfer.

Once the guest checks out, voiding the bill will reinstate the guest.

Void bill removes the bill number from financial postings.

Voided bills will show with a status of VOID and with zero amounts in the Folio_Tax table
