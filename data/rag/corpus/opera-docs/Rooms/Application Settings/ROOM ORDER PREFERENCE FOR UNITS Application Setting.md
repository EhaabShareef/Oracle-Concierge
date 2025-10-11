# ROOM ORDER PREFERENCE FOR UNITS Application Setting

**Topic**: Rooms
**Category**: Application Settings
**Source**: Rooms\Application Settings\ROOM ORDER PREFERENCE FOR UNITS Application Setting.md
**Generated**: 2025-10-09T10:55:26.471Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Rooms

---

## Documentation Content

# ROOM ORDER PREFERENCE FOR UNITS Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/room_order_preference_param.htm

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
ROOM ORDER PREFERENCE FOR UNITS Application Setting

Group. RESERVATIONS

Type. Setting

Application.  OVOS

Description.  Within the F3 Room Assignment screen when the OVOS license is active and search is conducted for multiple room types, the setting works in conjunction with the Room Display Order setting to determine if Units (room types with rotation) should display before or after non-unit rooms.

With Unit Grading Active:

If ROOMS WITH GRADE FIRST is selected, OPERA will first display rooms with a grade assigned for the selected room types.  These will be followed by those rooms without grade assigned in the order set in the ROOM DISPLAY ORDER application setting.

If ROOMS WITH GRADE LAST is selected, OPERA will first display rooms without a grade assigned in the order set in the ROOM DISPLAY ORDER application setting followed then by those rooms with grade assigned.

With Unit Grading Inactive:

If ROOMS WITH POINTS FIRST is selected, OPERA will first display room types with Rotation Setup/Points first. These will be followed by those rooms without Rotation Setup/Points defined in the order set in the ROOM DISPLAY ORDER application setting.

IF ROOMS WITH POINTS LAST is selected, OPERA will first display rooms without Rotation Setup/Points in the order set in the ROOM DISPLAY ORDER application setting followed then by those room types with Rotation Setup/Points.

Internal Name. ROOM_ORDER_PREFERENCE

Property Determination.

Activation / Inactivation Rules. 

Available when the OPV_<version number> Opera Vacation Ownership license is active.

Available Values.

ROOMS WITH POINTS FIRST- Room Types configured for Rotation will display BEFORE types that are not configured. (Available when the Ownership>Unit Grade application parameter is set to N)

 

ROOMS WITH POINTS LAST- Room Types configured for Rotation will display AFTER types that are not configured. (Available when the Ownership>Unit Grade application parameter is set to N)

 

ROOMS WITH GRADE FIRST- Rooms configured with a Grade for the selected room types will display BEFORE rooms without a Grade assigned. (Available when the Ownership>Unit Grade application parameter is set to Y)

 

ROOMS WITH GRADE LAST- Rooms configured with a Grade for the selected room types will display AFTER rooms without a Grade assigned. (Available when the Ownership>Unit Grade application parameter is set to Y)

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

Works in conjunction with the value defined in the Reservations>Room Display Order application setting.

Available values for this application setting vary based on if the Ownership>Unit Grade application parameter is set to Y or N.

Affected Areas

Menus / Screens / Fields.

Front Desk>Room Assignment

Room Plan (Ctrl+F3)

Reservations>Room Plan

Check In

Reservation>Room Number field

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
