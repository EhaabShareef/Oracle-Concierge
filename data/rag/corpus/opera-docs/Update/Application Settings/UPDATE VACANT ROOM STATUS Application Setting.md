# UPDATE VACANT ROOM STATUS Application Setting

**Topic**: Update
**Category**: Application Settings
**Source**: Update\Application Settings\UPDATE VACANT ROOM STATUS Application Setting.md
**Generated**: 2025-10-09T10:55:28.480Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Update

---

## Documentation Content

# UPDATE VACANT ROOM STATUS Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/update_vacant_room_status_param.htm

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
UPDATE VACANT ROOM STATUS Application Setting

Group.  Rooms Management

Type.  Setting

Application.  PMS

Description.  The housekeeping module of the night audit procedure will update all vacant rooms with a higher room status in the hierarchy to the status selected here. If no status is selected then the room status of vacant rooms will not be changed. The room status hierarchy is either Dirty->Clean->Pickup->Inspected(when Inspected active) or Dirty->Pickup->Clean (when Inspected not active).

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

<none>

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
