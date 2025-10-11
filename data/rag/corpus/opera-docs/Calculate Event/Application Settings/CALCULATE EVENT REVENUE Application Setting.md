# CALCULATE EVENT REVENUE Application Setting

**Topic**: Calculate Event
**Category**: Application Settings
**Source**: Calculate Event\Application Settings\CALCULATE EVENT REVENUE Application Setting.md
**Generated**: 2025-10-09T10:55:15.561Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Calculate Event

---

## Documentation Content

# CALCULATE EVENT REVENUE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/CALCULATE_EVENT_REVENUE_App_Setting_param.htm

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
CALCULATE EVENT REVENUE Application Setting

Group.  BLOCKS

Type.  Setting

Application.

PMS

ORS

S&C

Description. If the total number of Events attached to the Business Block is less than or equal to this value, the Catering Revenue will be automatically calculated in the Business Block screen and Sub Events will be automatically expanded in the Event Search screen.

Internal Name. CALCULATE_EVENT_REVENUE

Property Determination.

Activation / Inactivation Rules. 

Enter the desired number of events for automatic calculation of the 1) Catering Revenue and 2) expansion of Sub Events.

Catering Revenue
- When there is no value set in the CALCULATE EVENT REVENUE application setting, catering revenue is automatically calculated in the Catering Revenue section on the Business Block screen for all events associated with the business block.

- When a value is entered in the CALCULATE EVENT REVENUE application setting for the number of events (i.e. 25) whose revenue is to be calculated, the catering revenue will be automatically calculated in the Catering Revenue section on the Business Block screen for those number of events. This applies when the events attached are less than or equal to the value set (i.e. 25 or less).

- When the business block has more events than entered in the CALCULATE EVENT REVENUE application setting (i.e. 26+), the Catering Revenue will not be automatically calculated in the Business Block screen until the Calc button is selected. The Calc button is only visible when a value has been entered in the CALCULATE EVENT REVENUE application setting.

Event Search/Sub Event
- When a Business Block ID is populated in the Event Search screen, sub events will be automatically expanded for the first 13 events.

- When the application setting CALCULATE EVENT REVENUE is set to a value greater than 13, (i.e. 20) sub events will be automatically expanded up to the set amount of events (i.e. 20).

- After the set value of events has been reached, i.e. 20, any events after the 20th will not be automatically expanded.

Available Values.

Unlimited

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

CALCULATE EVENT REVENUE Application Setting is visible when one of the following application functions is active:

Blocks>DIARY
Catering>CATERING EVENTS
Blocks>CENTRAL DIARY

Affected Areas

Menus / Screens / Fields.

Business Management>Events>Event Search/Sub Events

Business Management>Blocks>Catering Revenue

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

<none>
