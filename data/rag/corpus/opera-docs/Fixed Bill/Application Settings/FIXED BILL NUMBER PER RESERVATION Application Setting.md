# FIXED BILL NUMBER PER RESERVATION Application Setting

**Topic**: Fixed Bill
**Category**: Application Settings
**Source**: Fixed Bill\Application Settings\FIXED BILL NUMBER PER RESERVATION Application Setting.md
**Generated**: 2025-10-09T10:55:19.516Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Fixed Bill

---

## Documentation Content

# FIXED BILL NUMBER PER RESERVATION Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/fix_bill_reservation_param.htm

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
FIXED BILL NUMBER PER RESERVATION Application Setting

Group.  CASHIERING

Type.  Parameter

Application.  PMS

Description.  Fixed Bill Number per Guest per Stay

Internal Name. FIX_BILL_NUMBERING

Property Determination. When a folio number is generated, use the same number for each subsequent checkout/interim bill/advanced bill generated for the reservation regardless of the window. This bill number can be used to pull up all folio window totals in history. The folio that is settled to the AR account, when viewing from an AR account, shows the details for the respective transactions belonging to the invoice number that they were applied to.

Note: When the AR SETTLEMENT PRINT TASK parameter is active and settling a Billing window that already has transactions that were settled to Direct Bill and have bill number assigned, any new charges without a bill number settled to any other payment method other than Direct Bill will also use the AR FOLIO layout and AR FOLIO PRINT TASK, the reason being that the folio will already include the direct bill transaction from earlier settlement.

Activation / Inactivation Rules. 

FIX BILL WINDOW=N; FOLIO NOREPRINT=N; FOLIO REVISION NUMBER=N or country mode is not null.

Available Values.

Y (Yes)

N (No)

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Cashiering > Billing

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

When the Cashiering > Permanent Folio Storage application parameter is set to Y, the last folio created for the Fixed Bill Number will be stored.
