# MAXIMUM NUMBER OF NIGHTS Application Setting

**Topic**: Maximum Number
**Category**: Application Settings
**Source**: Maximum Number\Application Settings\MAXIMUM NUMBER OF NIGHTS Application Setting.md
**Generated**: 2025-10-09T10:55:21.707Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Maximum Number

---

## Documentation Content

# MAXIMUM NUMBER OF NIGHTS Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/max_no_of_nights_param.htm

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
MAXIMUM NUMBER OF NIGHTS Application Setting

Group.  Reservations

Type.  Setting

Application.  PMS

                     S&C

                     ORS (Global)

Description. The maximum number of nights a reservation can be booked.

Internal Name. MAX_NO_OF_NIGHTS

Property Determination. In addition to controlling the maximum number of nights of a transient reservation, the value set here also controls the display of In House bookings in various screens. In House bookings are bookings whose Start Date and End Date encompass the current business date. In House bookings are listed, ordered by Start Date. In addition, the Start Date must be later than the current business date minus the value specified by the Maximum Number of Nights application setting; if this setting is null, 365 is assumed.

Activation / Inactivation Rules. 

<none>

Available Values.

<none>

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

Blocks>Settings>Maximum Number of Block Days

The setting for Maximum Number of Nights should not be greater than the setting for Maximum Number of Block Days.

Affected Areas

Menus / Screens / Fields.

Reservations>Details

Front Desk>Accounts

(any path for new reservation creation)

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.
