# ALLOW SPACE OVERBOOKING OF MASTER BLOCKS EVENTS Application Setting

**Topic**: Allow
**Category**: Application Settings
**Source**: Allow\Application Settings\ALLOW SPACE OVERBOOKING OF MASTER BLOCKS EVENTS Application Setting.md
**Generated**: 2025-10-09T10:55:14.110Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Allow

---

## Documentation Content

# ALLOW SPACE OVERBOOKING OF MASTER BLOCKS EVENTS Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/ALLOW_SPACE_OVERBOOKING_OF_MASTER_BLOCKS_EVENTS_application_setting_param.htm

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
ALLOW SPACE OVERBOOKING OF MASTER BLOCKS EVENTS Application Setting

Group.  CATERING

Type.  Parameter

Application.

PMS
S&C

Description. When active, sub blocks and sub allocations can overbook event space when the event is booked by their master block or master allocation.

Internal Name. ALLOW_SPACE_OVERBOOKING_OF_MASTER_BLOCKS_EVENTS

Property Determination.

Activation / Inactivation Rules. 

<none>

Available Values.

N - Not Active

Y - Active

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

This application parameter is visible if one of the following is active:

Application Function Catering>CATERING EVENTS
SFA>Application Function>Blocks>CENTRAL DIARY

Affected Areas

Menus / Screens / Fields.

Business Block>Master Allocation>New/Edit>Block Screen|Catering tab
Business Block>Sub Allocation>New/Edit>Events button>Events Search screen>New button|Select Master Allocation or Sub Allocation
Business Block>Master Block>New/Edit>Grid>Sub Block Grid|Details button
Business Block>Master Block>Edit>Events Search screen>New button>Select Master Block or Sub Block

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

When this application parameter is active, the Master Allocation or Master Block holds the space for the entire span of the group event dates, so that the space cannot be booked in between events by others. The Sub Allocation and Sub Blocks block the space for the specific event requirements.

When inactive, the overbooking of events is only allowed when the events have the same Block ID.
