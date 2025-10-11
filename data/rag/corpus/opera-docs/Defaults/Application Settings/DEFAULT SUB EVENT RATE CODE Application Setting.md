# DEFAULT SUB EVENT RATE CODE Application Setting

**Topic**: Defaults
**Category**: Application Settings
**Source**: Defaults\Application Settings\DEFAULT SUB EVENT RATE CODE Application Setting.md
**Generated**: 2025-10-09T10:55:17.993Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Defaults

---

## Documentation Content

# DEFAULT SUB EVENT RATE CODE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/25572.htm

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
DEFAULT SUB EVENT RATE CODE Application Setting

Group.  CATERING

Type.  Setting

Application.

S&C

SFA

Description. Allows for Sub Events to be created with a predetermined rate code.

Internal Name. DEFAULT_SUB_EVENT_RATE_CODE

Property Determination.

Activation / Inactivation Rules. 

This setting is only visible when the application function SUB EVENTS ACTIVE is Active.

The Rate Code selected in this application setting will be defaulted to a Sub Event on creation.

If there is no value in this application setting, a Sub Event will inherit the Rate Code from its Master Event upon creation.

If the value in this application setting is not configured for the Function Space defaulted to the Sub Event, the Rate Code field is left blank and user will have to select a valid Rate Code.

When the Function space on the Sub Event is changed, the application setting default is disregarded and normal event behavior is followed.

If a Discount % has been added to a Master Event, that Discount is only applied to the Sub Event if there is no value in this application setting.

When an Event is Converted to a Sub Event:

If the user selects for the sub event to inherit the master event's space, the Rate Code will default based on the value in this application setting.
If the user selects for the sub event to not inherit the master event's space, no change will be made to the Rate Code on the Sub Event.

Available Values.

Configured Function Space Rate Codes.

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

Catering>Sub Events Active

Affected Areas

Menus / Screens / Fields.

Events Screen>Rate Code field

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

<none>
