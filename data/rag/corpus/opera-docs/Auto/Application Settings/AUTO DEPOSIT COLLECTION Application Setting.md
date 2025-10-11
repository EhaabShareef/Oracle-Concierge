# AUTO DEPOSIT COLLECTION Application Setting

**Topic**: Auto
**Category**: Application Settings
**Source**: Auto\Application Settings\AUTO DEPOSIT COLLECTION Application Setting.md
**Generated**: 2025-10-09T10:55:14.562Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Auto

---

## Documentation Content

# AUTO DEPOSIT COLLECTION Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/auto_deposit_screen_param.htm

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
AUTO DEPOSIT COLLECTION Application Setting

Group.  RESERVATIONS

Type.  Parameter

Application. PMS

                    ORS (Global)

Description. The deposit screen on new reservations with existing deposit schedules will automatically appear when the user saves the reservation. Based on the configuration of applicable Deposit Schedules and Deposit/Cancellation rules, it may also take the user one step further and automatically open the deposit payment form with the expected deposit amount already pre-populated in the payment form.

Internal Name. AUTO_DEPOSIT_SCREEN

Property Determination. When the parameter is active, the Deposit Screen automatically displays with the deposit amount already populated based on the Deposit Rule, but the Payment form also automatically displays pre-populated with the deposit amount, based on the applicable deposit rules. This will only occur when saving a new reservation that has existing deposit schedules. Exclusion is for Walk in reservations.

Activation / Inactivation Rules. 

<none>

Available Values.

Y- Yes

N- No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Reservations > Update Reservations > Check In

 

Reservations > Update Reservation > Edit > Reservation

 

Front Desk > Arrivals > Check In

 

Reservations > Options > Shares > Check In

 

Control F4 (Dashboard) > Check In

 

Front Desk > Queue Reservations > Check In

 

Reservations > Room Plan > Check In

 

Reservations > Waitlist > Check In

 

Configuration > Reservations > Codes > Deposit/Cancellation Rules Schedule

 

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

Will not display for Walk In reservations
