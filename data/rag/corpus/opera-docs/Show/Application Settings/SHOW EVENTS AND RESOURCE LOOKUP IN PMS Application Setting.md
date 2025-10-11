# SHOW EVENTS AND RESOURCE LOOKUP IN PMS Application Setting

**Topic**: Show
**Category**: Application Settings
**Source**: Show\Application Settings\SHOW EVENTS AND RESOURCE LOOKUP IN PMS Application Setting.md
**Generated**: 2025-10-09T10:55:27.331Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Show

---

## Documentation Content

# SHOW EVENTS AND RESOURCE LOOKUP IN PMS Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/SHOW_EVENTS_AND_RESOURCE_LOOKUP_IN_PMS_param.htm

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
SHOW EVENTS AND RESOURCE LOOKUP IN PMS Application Setting

Group.  BLOCKS

Type.  Parameter

Application.

  PMS

  S&C

Description. The Show Events and Resource Lookup in PMS parameter is visible in PMS for properties that have both PMS and S&C licenses active when the application function Catering>Catering Events is set to Y. This parameter is not visible for properties in a PMS only environment, nor is it visible in an S&C only environment. When active, from within PMS, users can access S&C menu drop-down options Reservations>Blocks>Events, Event Waitlist, and Resource Lookup.

Internal Name. SHOW_EVENTS_AND_RESOURCE_LOOKUP_IN_PMS

Property Determination.

Activation / Inactivation Rules. 

<none>

Available Values.

Y - Yes

N - No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

The application function Catering>Catering Events must be set to Y for the Show Events and Resource Lookup in PMS parameter to be visible.

When the Show Events and Resource Lookup in PMS application parameter is active, these menu options are available in PMS when selecting Reservations>Blocks:

The Events menu option is available.

The Event Waitlist menu option is available when the application function Catering>Event Waitlist is active.

The Resource Lookup menu option is available when the application function Catering>Event Resources is active.

 - The Resource Lookup submenu option Catering Packages/Templates>Package and Templates Setup is available when the application function Catering>Event Packages and Catering>Event Templates is active.

 - The Resource Lookup submenu option Catering Packages/Templates>Pricing Setup is available when the application function Catering>Event Packages is active.

Affected Areas

Menus / Screens / Fields.

In PMS, select the drop-down menu:

 - Reservations>Blocks>Events

 - Reservations>Blocks>Event Waitlist

 - Reservations>Blocks>Resource Lookup>Catering Packages/Templates>Package and Templates Setup

 - Reservations>Blocks>Resource Lookup>Catering Packages/Templates>Pricing Setup

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

In PMS, these menu options only appear in the drop-down menu and not as icon or button options.
