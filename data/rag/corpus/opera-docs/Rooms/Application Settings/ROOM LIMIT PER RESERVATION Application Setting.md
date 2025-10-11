# ROOM LIMIT PER RESERVATION Application Setting

**Topic**: Rooms
**Category**: Application Settings
**Source**: Rooms\Application Settings\ROOM LIMIT PER RESERVATION Application Setting.md
**Generated**: 2025-10-09T10:55:26.468Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Rooms

---

## Documentation Content

# ROOM LIMIT PER RESERVATION Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/per_reservation_room_limit_param.htm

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
ROOM LIMIT PER RESERVATION Application Setting

Group.  Reservations

Type.  Setting

Application.  PMS

                     ORS (Global)

Description.  Maximum Number of Rooms Sold per Reservation

Internal Name. PER_RESERVATION_ROOM_LIMIT

Property Determination.

Activation / Inactivation Rules. 

<none>

Available Values.

Numeric values

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

When the Room Limit Per Reservation application setting is set to 1 and the Reservation>Shares application function is set to N, then the number of rooms field or column will not display on a number of screens and reports.

Affected Areas

Menus / Screens / Fields.

The number of rooms field is not displayed on the following screens when the Room Limit per Reservation value is set to 1:

Reservation List

Group Rooming List

Party

Profile Search Screen

Waitlist Screen

Reservation Search

Reports & Report Forms.

The number of rooms column is not displayed on the following reports when the Room Limit per Reservation value is set to 1:

departure_all (Departure Report)

grpdepbyroom (Group Departure by Room)

grprmlist (Group Rooming List)

hk_allstatus (Housekeeping Status)

loyalty_member_stay (Membership Report)

nacancel (Cancellation Report)

nanashow (No Shows of the Day)

rescancel (Cancellation Report)

resenteredon (Reservations Entered On and By)

res_with_discounts (Reservation with Discounts)

resreservyesterday (Reservations - Made Yesterday

reswaitlist (Waitlist)

resrepeatguest (Reservations Repeat Guest)

respreblocked (Reservation Pre-Blocked)

Permissions.

<none>

Other Areas.

When the setting is blank (no entered value) OPERA assumes an unlimited number of rooms per reservation allowed.

When the setting is 1 and the Reservations>Shares application function is set N, then the Rooms field and column will be removed from OPERA forms and reports.
