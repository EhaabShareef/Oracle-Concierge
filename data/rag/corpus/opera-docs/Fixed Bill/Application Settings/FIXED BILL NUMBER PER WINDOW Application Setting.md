# FIXED BILL NUMBER PER WINDOW Application Setting

**Topic**: Fixed Bill
**Category**: Application Settings
**Source**: Fixed Bill\Application Settings\FIXED BILL NUMBER PER WINDOW Application Setting.md
**Generated**: 2025-10-09T10:55:19.518Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Fixed Bill

---

## Documentation Content

# FIXED BILL NUMBER PER WINDOW Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/fix_bill_window_param.htm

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
FIXED BILL NUMBER PER WINDOW Application Setting

Group.  CASHIERING

Type.  Parameter

Application.  PMS

Description.  Fixed Bill Number per Folio Window per Guest per Stay

Internal Name. FIX_BILL_WINDOW

Property Determination. When a folio number is generated use a separate bill number for each window. Each window is located in history using a separate bill number.

When FIXED BILL NUMBER PER WINDOW is active and GENERATE ZERO BILL is inactive, if a payment transaction from an already settled window 1 is moved to another window (e.g., window 2) and the reservation is checked out again by making a payment against window 1, the folio correctly prints if the Print Folio check box is selected on the Payment screen.

When the  AR SETTLEMENT PRINT TASK parameter is active and settling a Billing window that already has transactions that were settled to Direct Bill and have bill number assigned, any new charges without a bill number settled to any other payment method other than Direct Bill will also use the AR FOLIO layout and AR FOLIO PRINT TASK, the reason being that the folio will already include the direct bill transaction from earlier settlement.

Activation/Inactivation Rules

FIX BILL RESERVATION=N; FOLIO NOREPRINT=N; FOLIO REVISION NUMBER=N or country mode is not null.

Available Values.

Y (Yes)

N (No)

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

Notes.

When the Cashiering > Permanent Folio Storage application parameter is set to Y, the last folio created for the Window for that Day will be stored.
