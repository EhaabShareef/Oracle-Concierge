# APPLICATION INDICATOR Application Setting

**Topic**: Application Indicator
**Category**: Application Settings
**Source**: Application Indicator\Application Settings\APPLICATION INDICATOR Application Setting.md
**Generated**: 2025-10-09T10:55:14.224Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Application Indicator

---

## Documentation Content

# APPLICATION INDICATOR Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/application_indicator_param.htm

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
APPLICATION INDICATOR Application Setting

Group.  GENERAL

Type.  Parameters

Application.

PMS

Description. This feature turns on the application indicator, which is a small window that provides information about traces and OXI Failed Messages to the user. This small application gets installed upon the user's next login, when the feature is setup correctly. It is assignable to a specific property, or specific user departments within the properties.

Internal Name. APP_INDICATOR

Property Determination. When set to Y, Status Indicators will appear in floating form similar to a traffic light. These indicators currently serve traces, OXI fail messages and will potentially serve other features in the future.

Activation / Inactivation Rules. 

<none>

Available Values.

Y - Yes

N - No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Setup > Configuration > Setup > Application Indicator > New/Edit

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

The OPERA Application Indicator is automatically closed in the following scenarios:

- User selects F8. When the user logs back in via the F8 option, then the OPERA Application Indicator will automatically be restarted.

- Exit icon is selected form the OPERA Menu or Exit is selected from the menu options title bar.

- When Log Off is clicked on the OPERA Login web page.

- Anytime the browser window is closed.
