# ROOM CONDITIONS Application Setting

**Topic**: Rooms
**Category**: Application Settings
**Source**: Rooms\Application Settings\ROOM CONDITIONS Application Setting.md
**Generated**: 2025-10-09T10:55:26.463Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Rooms

---

## Documentation Content

# ROOM CONDITIONS Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/house_assignment_param.htm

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
ROOM CONDITIONS Application Setting

Group.  ROOMS MANAGEMENT

Type.  Function

Application.  PMS

Description.  Activate House Assignments Functionality

Internal Name. HOUSE_ASSIGNMENT

Property Determination. Do you want the ability to hold specific rooms aside from being blocked by the front office without affecting availability? (This essentially "hides" a room from the vacant room search) Rooms can be placed on assignment for general or housekeeping reasons as defined by the property. Neither of these statuses prevent a room from being booked, however, they will forewarn Reservations as to their status that may cause them to book or check in to these rooms. General Assignment rooms will be removed from the vacant room list and will not auto block at check in. Housekeeping Assignment rooms will appear on the vacant room list and are available at check in.

Activation / Inactivation Rules. 

Cannot inactivate the function if House Assignments exist.

Available Values.

Y (Yes)

N (No)

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Rooms Management>Housekeeping>House Assignment

Config>Reservations>Codes>Assignment Reasons

Front Desk>Room Blocking

Reports & Report Forms.

hkassignroomall

Permissions.

ROOM_ASSIGN_GENERAL

ROOM_ASSIGN_UNASSIGN

ROOM_ASSIGN_VIEW

ROOM_ASSIGN_ HOUSKEEPING

Other Areas.

<none>
