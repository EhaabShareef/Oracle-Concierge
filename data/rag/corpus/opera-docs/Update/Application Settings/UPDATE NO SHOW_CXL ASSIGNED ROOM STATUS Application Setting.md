# UPDATE NO SHOW CXL ASSIGNED ROOM STATUS Application Setting

**Topic**: Update
**Category**: Application Settings
**Source**: Update\Application Settings\UPDATE NO SHOW_CXL ASSIGNED ROOM STATUS Application Setting.md
**Generated**: 2025-10-09T10:55:28.475Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Update

---

## Documentation Content

# UPDATE NO SHOW/CXL ASSIGNED ROOM STATUS Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/update_no_show_assigned_room_status_param.htm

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
UPDATE NO SHOW/CXL ASSIGNED ROOM STATUS Application Setting

Group.  ROOMS MANAGEMENT

Type.  Setting

Application.  PMS
                     S&C

                     OVOS

Description.  The night audit procedure hkpgk.update_room_status_proc will update all No Show rooms to the room status selected here. If no status is selected, then the room status of the no show assigned rooms will not be changed. If a reservation with an assigned room number cancels on the expected day of arrival, the reservation too shall adhere to this set room status.

	Internal Name. UPDATE_NO_SHOW_ASSIGNED_ROOM_STATUS

Property Determination.

Activation / Inactivation Rules. 

The Hierarchy for Housekeeping Statuses is based on the following active functions:

 

Assuming Inspected and Pick Up are active, hierarchy is Inspected, Pick Up, Clean, Dirty.

 

Assuming Inspected is active and Pick Up is inactive, hierarchy is Inspected, Clean, Dirty.

 

Assuming Inspected is inactive and Pick Up is active, hierarchy is Clean, Pick Up, Dirty.

 

Assuming Inspected and Pick Up are both inactive, hierarchy is Clean, Dirty.

Available Values.

Dirty

 

Clean

 

Pickup (If Rooms Management>Pickup Status application function is active)

 

Inspected (If Rooms Management>Inspected Status application function is active)

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

Assumption: This setting does not apply to those room numbers assigned to another reservation checked in or a sharer reservation.

Affected Areas

Menus / Screens / Fields.

Rooms Management>Housekeeping>Housekeeping Management

 

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

The room’s status will only change should it be higher on the room status hierarchy based on the property’s active application rooms management functions.

 

Example:  Should the property have both the Inspected and Pickup functions active, the Housekeeping Room Status hierarchy begins at the top with Inspected, then Pickup, then Clean, and finally Dirty.  Should the room be in Inspected status and the Cancellation occurs, the room will be changed to Pickup if parameter value is Pickup.  If the room’s status was Dirty prior to the cancellation occurring, the room’s status would not change as Dirty is of a lower status than Pickup.
