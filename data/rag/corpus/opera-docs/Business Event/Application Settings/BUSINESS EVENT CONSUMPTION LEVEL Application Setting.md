# BUSINESS EVENT CONSUMPTION LEVEL Application Setting

**Topic**: Business Event
**Category**: Application Settings
**Source**: Business Event\Application Settings\BUSINESS EVENT CONSUMPTION LEVEL Application Setting.md
**Generated**: 2025-10-09T10:55:15.428Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Business Event

---

## Documentation Content

# BUSINESS EVENT CONSUMPTION LEVEL Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/business_event_consumption_level_param.htm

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
BUSINESS EVENT CONSUMPTION LEVEL Application Setting

Group. GENERAL

Type. Parameter

Application. PMS

Description. Define the level of business events consumption. When set to External Databases, changes made to the subscription of business events will affect only those properties associated to the selected External Database.

Internal Name. BUSINESS_EVENT_CONSUMPTION_LEVEL

Property Determination.

Activation / Inactivation Rules. 

<none>

Available Values.

External System (default) - Changes made to the subscription of business events will affect all properties.

External Databases - This message prompts: ‘Do you want to copy the existing business events configuration on the database level Y/N’. If you select ‘Y’, the existing business events configuration for all external systems will be copied for all existing databases configured. If ‘N’, the existing business events configuration will not be copied on the database level for external systems configured.

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Business Event Configuration screen

External Databases screen (available when External Databases is selected)

External Systems screen

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

<none>
