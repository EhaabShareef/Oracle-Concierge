# MINIMUM NIGHTS TO PAY WITH FORCE PAYMENT Application Setting

**Topic**: Minimum Nights
**Category**: General
**Source**: Minimum Nights\General\MINIMUM NIGHTS TO PAY WITH FORCE PAYMENT Application Setting.md
**Generated**: 2025-10-09T10:55:22.103Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Minimum Nights

---

## Documentation Content

# MINIMUM NIGHTS TO PAY WITH FORCE PAYMENT Application  Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/minimum_nights_to_pay_with_force_payment_param.htm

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
MINIMUM NIGHTS TO PAY WITH FORCE PAYMENT Application  Setting

Group.  RESERVATIONS

Type.  Setting

Application.

PMS

Description. The number of nights a guest must pay for before check in is completed with Reservations>Cashiering Flow at Checkin/During Stay set to FORCE PAYMENT. If the reservation nights are less than the value in this application setting then the user will not be able to change the nights to a value less than the reservation nights that default on the Payment screen during check in. For example, if 2 is specified as the Minimum Nights To Pay With Force Payment and the reservation is for 1 night, 1 appears in the Nights field on the Payment screen and it cannot be changed. If the reservation is for 3 nights, 3 appears in the Nights field on the Payment screen; you may change the Nights value to 2, but not to 1. In no case may you specify a number of nights equal to 0 or greater than the number of nights on the reservation.

Internal Name. MIN_NIGHTS_PAY_WITH_FORCE_PAYMENT

Property Determination.

Activation / Inactivation Rules. 

<none>

Available Values.

Default is null (no minimum number of nights).

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

Available when Reservations > Cashiering Flow at Checkin/During Stay is set to FORCE PAYMENT.

Affected Areas

Menus / Screens / Fields.

Payment screen

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
