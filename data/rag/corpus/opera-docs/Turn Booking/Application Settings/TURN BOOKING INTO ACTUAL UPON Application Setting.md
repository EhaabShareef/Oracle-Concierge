# TURN BOOKING INTO ACTUAL UPON Application Setting

**Topic**: Turn Booking
**Category**: Application Settings
**Source**: Turn Booking\Application Settings\TURN BOOKING INTO ACTUAL UPON Application Setting.md
**Generated**: 2025-10-09T10:55:28.346Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Turn Booking

---

## Documentation Content

# TURN BOOKING INTO ACTUAL UPON Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/turn_booking_into_actual_upon_param.htm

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
TURN BOOKING INTO ACTUAL UPON Application Setting

Group.  Blocks

Type.  Setting

Application.  S&C

Description.  Turn a booking into ACTUAL upon Booking arrival/ Booking departure.

Property Determination. This parameter controls when the business block status is automatically changed to a status of ACTUAL.  It can be set to the arrival date of the booking, the departure date of the booking, or not used.  When Not Used is selected, the booking will NOT be automatically updated to ACTUAL status, users will have to change the booking status manually.

For properties with an active PMS license, but no active S&C license, this setting is not visible and the bookings will be turned to definite on arrival. If PMS is active, bookings will be turned to ACTUAL if the end of day procedure Allotment Cutoff (pms_grgrid.night_allotment_cutoff) is active.  In an S&C only property bookings will be turned to ACTUAL if the S&C Background Process ‘Turning Bookings Into Actuals’ is Active.

Activation / Inactivation Rules. 

<none>

Available Values.

ARRIVAL (Bookings will be turned to ACTUAL on the booking arrival date.)

DEPARTURE (Bookings will be turned to ACTUAL on the booking departure date.)

NOTUSED (Bookings will not be turned to ACTUAL.)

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

<none>
