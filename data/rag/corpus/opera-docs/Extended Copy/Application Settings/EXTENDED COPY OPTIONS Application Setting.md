# EXTENDED COPY OPTIONS Application Setting

**Topic**: Extended Copy
**Category**: Application Settings
**Source**: Extended Copy\Application Settings\EXTENDED COPY OPTIONS Application Setting.md
**Generated**: 2025-10-09T10:55:19.210Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Extended Copy

---

## Documentation Content

# EXTENDED COPY OPTIONS Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/extended_copy_options_param.htm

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
EXTENDED COPY OPTIONS Application Setting

Group. Blocks

Type. Parameter

Application. PMS

                     S&C

                     ORS (Global)

Description. Copy Bookings with Extended Options.

Property Determination.

Activation / Inactivation Rules. 

<none>

Available Values.

Y- Yes

N- No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

When the application parameter Blocks>Copy Forecast Figures is set to Y and the application parameter Blocks> Extended Copy Options is set to N, the Forecast Figures from the Source Event will be copied to the Target Event.
When the application parameter Blocks>Copy Forecast Figures is set to Y and the application parameter Blocks>Extended Copy Options is set to Y, the check box Forecast Figures will be selected by default in the Event Copy Options screen and the Event Forecast Figures will be selected by default in the Copy Business Block screen.
When the application parameter Blocks>Copy Forecast Figures is set to N and the application parameter Blocks>Extended Copy Options is set to N, the Forecast Figures from the Source Event will not be copied to the Target Event.
When the application parameter Blocks>Copy Forecast Figures is set to N and the application parameter Blocks>Extended Copy Options is set to Y, the check box Forecast Figures will not be selected by default in the Event Copy Options screen and Event Forecast Figures will not be selected by default in the Copy Business Block screen.

Affected Areas

Menus / Screens / Fields.

Business Blocks>Options>Copy>Default Room Block if at least one detail record exists, and Events and Space if at least one record exists.

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
