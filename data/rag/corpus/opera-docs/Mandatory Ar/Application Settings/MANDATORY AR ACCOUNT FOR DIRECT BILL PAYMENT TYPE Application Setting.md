# MANDATORY AR ACCOUNT FOR DIRECT BILL PAYMENT TYPE Application Setting

**Topic**: Mandatory Ar
**Category**: Application Settings
**Source**: Mandatory Ar\Application Settings\MANDATORY AR ACCOUNT FOR DIRECT BILL PAYMENT TYPE Application Setting.md
**Generated**: 2025-10-09T10:55:21.489Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Mandatory Ar

---

## Documentation Content

# MANDATORY AR ACCOUNT FOR DIRECT BILL PAYMENT TYPE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/mandatory_ar_account_for_direct_bill_payment_type_param.htm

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
MANDATORY AR ACCOUNT FOR DIRECT BILL PAYMENT TYPE Application Setting

Group.  RESERVATIONS

Type.  Setting

Application.

PMS

S&C

ORS

Description. OPERA will not allow the user to create a reservation or check in the guest or both, if the payment type on the reservation is Direct Bill and no AR account is existing. In addition, when the parameter function PAYMENT TYPES PER WINDOW is active, when entering the payment type Direct Bill on window 2 or higher, the user will be prompted to create an AR account if no AR account is existing for the Payee of that window.

Internal Name. MANDATORY_AR_ACCOUNT_FOR_DIRECT_BILL_PAYMENT_TYPE

Property Determination. With a value set, the property is not allowing the user to create a reservation or check in the guest or both, if the payment type on the reservation is Direct Bill and no AR account is existing.

Activation / Inactivation Rules. 

<none>

Available Values.

Check In

None

Reservation

Reservation/Check In

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

Available when the Cashiering > Accounts Receivables application function is set to Y.

Affected Areas

Menus / Screens / Fields.

Reservations > New Reservation

Reservations > New Reservations > Payment Type Ellipsis button

Reservations > Update Reservation > Check In

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

When the OPV_<version number> OPERA Vacation Ownership System license is active and the Reservations>Mandatory AR Account for Direct Bill Payment Type application is set to Reservation, Check In, or Reservation/Check In, then for a Owner/Auth. User reservation, a valid AR account must exist if Direct Bill payment method is being associated with a reservation.
