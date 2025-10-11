# DEPOSIT RESERVATION TYPE Application Setting

**Topic**: Deposit
**Category**: Application Settings
**Source**: Deposit\Application Settings\DEPOSIT RESERVATION TYPE Application Setting.md
**Generated**: 2025-10-09T10:55:18.161Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Deposit

---

## Documentation Content

# DEPOSIT RESERVATION TYPE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/deposit_reservation_type_param.htm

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
DEPOSIT RESERVATION TYPE Application Setting

Group.  RESERVATIONS

Type.  Setting

Application.  PMS

                     S&C

                     ORS (Global)

Description.  Default Reservation Type for Deposit Payments

Property Determination. This setting defines a default reservation type that will be applied to the reservation upon payment of the deposit. This feature is useful, for example, when the property wants to automatically advance the reservation type associated with new reservations from a "non-guaranteed" to a "guaranteed" reservation type once the deposit is paid. The deposit reservation type appears by default in the Res. Type field on the Reservation Deposit Payment screen.

If no Deposit Reservation Type is specified, the reservation type specified by the Reservation>Reservation Type application setting becomes the default on the Reservation Deposit Payment screen. And if no Reservation Type setting is specified, the reservation type on the guest reservation becomes the default. Regardless of where it originates, the reservation type that appears in the Res. Type field on the Reservation Deposit Payment screen can be changed by selecting the down arrow on that field.

When batch processing is being used to process reservation deposit payments, for example during End of Day processing or when using the batch Process feature on the Reservation Deposit/Cancellation screen, the reservation's reservation type is automatically updated to the reservation type specified by this setting. If the Deposit Reservation Type application setting is null, no update is made to the reservation's reservation type.

Activation / Inactivation Rules. 

<none>

Available Values.

All active reservation types

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

If null, then the Reservations>Reservation Type setting is used.  If the Reservation Type setting is also null, the reservation type on the guest  reservation is used.

Affected Areas

Menus / Screens / Fields.

Reservations>Options>Deposit>Payment

 

Cashiering>Cashier Functions>Reservation Deposits

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
