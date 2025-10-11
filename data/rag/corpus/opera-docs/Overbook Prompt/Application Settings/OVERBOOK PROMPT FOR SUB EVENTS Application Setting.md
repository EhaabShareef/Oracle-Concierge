# OVERBOOK PROMPT FOR SUB EVENTS Application Setting

**Topic**: Overbook Prompt
**Category**: Application Settings
**Source**: Overbook Prompt\Application Settings\OVERBOOK PROMPT FOR SUB EVENTS Application Setting.md
**Generated**: 2025-10-09T10:55:23.432Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Overbook Prompt

---

## Documentation Content

# OVERBOOK PROMPT FOR SUB EVENTS Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/overbook_prompt_for_sub_events_param.htm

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
OVERBOOK PROMPT FOR SUB EVENTS Application Setting

Group.  CATERING

Type.  Parameter

Application.

S&C

ORS/SFA

Description. Prompt with overbook message when a deduct from inventory sub event is booked into the same space as another deduct from inventory event.

Internal Name. OVERBOOK_PROMPT_FOR_SUB_EVENTS

Property Determination. When a deduct from inventory event is booked into the same function space as another deduct from inventory event, you will receive an overbooking warning: "Function space <function space name> has been booked by event <event name> from <date and time> to <date and time>." You may select the Overbook button to proceed with the move or Close to cancel the action. The Catering>Overbook Prompt for Sub Events application parameter may be used to control this message for sub events. If the parameter is set to Y, the overbooking message will be displayed. If the parameter is set to N, the overbooking message is not displayed.

Activation / Inactivation Rules. 

Available when Catering>Catering Events application function = Y and Catering>Sub Events application function = Y.

Available Values.

Yes (Y) Default

No (N)

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Event Space Setup screen

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

<none>
