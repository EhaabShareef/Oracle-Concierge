# REVALIDATE AVAILABILITY BEFORE SAVING Application Setting

**Topic**: Revalidate Availability
**Category**: Application Settings
**Source**: Revalidate Availability\Application Settings\REVALIDATE AVAILABILITY BEFORE SAVING Application Setting.md
**Generated**: 2025-10-09T10:55:26.269Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Revalidate Availability

---

## Documentation Content

# REVALIDATE AVAILABILITY BEFORE SAVING Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/revalidate_availability_before_saving_param.htm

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
REVALIDATE AVAILABILITY BEFORE SAVING Application Setting

Group.  RESERVATIONS

Type.  Parameters

Application.

PMS

ORS (Property)

Description. Affects the reservations created from the ORS "Sales Screen" or PMS "Cross Selling" screen. When enabled, availability will be re-checked before saving the reservation to avoid silent overrides and overbooks.

Internal Name. REVALIDATE_INVENTORY_BEFORE_SAVING

Property Determination. When set to Y, for a user to book a room type that is sold out, the user must have the permission to overbook or the system will prompt to either "override" the prompt using another user with the overbook permission or to abort the reservation.

For example, consider the following scenario: REVALIDATE AVAILABILITY BEFORE SAVING is set to Y and User A (no overbooking permission) and User B are both trying to book the last room of type "King." User B beats User A to the booking and saves his reservation for the room type. User A is still in the process of making the reservation and books the same room type, King, but it is sold out. When User A tries to save the reservation, the system  prompts him to either override the prompt with another user who has the overbooking permission or to abort the reservation.

Activation / Inactivation Rules. 

<none>

Available Values.

Y - Yes

N - No

Add On Licenses/Country Specifics.

In PMS, the OPP_MHT2 Multi-Property Cross Reservations add-on license must be active for this parameter to be available.

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

ORS>Reservations>Sales Screen

PMS>Reservations>Cross Selling

PMS>F7

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
