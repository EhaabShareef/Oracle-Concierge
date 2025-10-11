# OCCUPANCY SPLIT PER ROOM TYPE Application Setting

**Topic**: Occupancy Split
**Category**: Application Settings
**Source**: Occupancy Split\Application Settings\OCCUPANCY SPLIT PER ROOM TYPE Application Setting.md
**Generated**: 2025-10-09T10:55:22.615Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Occupancy Split

---

## Documentation Content

# OCCUPANCY SPLIT PER ROOM TYPE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/use_occupancy_for_roomblock_param.htm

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
OCCUPANCY SPLIT PER ROOM TYPE Application Setting

Group.  Blocks

Type.  Parameter

Application.  PMS

                     S&C

                     ORS (Global)

Description.  Controls where the number of occupants per room type is to be set on the block grid. This allows for a more accurate forecast and the value in the "Pax per Room" will be ignored.

Internal Name. USE_OCCUPANCY_FOR_ROOMBLOCK

Property Determination. Determines whether rates for business blocks can be split by occupancy or not. When the parameter is Y, room grids will be built based on room type and occupancy. The number of rooms for each occupancy level must be entered separately. This will result in a more accurate forecasting of the number of persons arriving with a group as well as the total revenue if rooms are priced differently based on the number of people in the room. When the parameter is set to N, room grids are built using only the total number of rooms of each room type and forecasted revenues are based on single occupancy of all rooms.

Activation / Inactivation Rules. 

<none>

Available Values.

Y (Yes)

N (No)

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

SFA Booking Lead Bookings

 

Business Blocks

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
