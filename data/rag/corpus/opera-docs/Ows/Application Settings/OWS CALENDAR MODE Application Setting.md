# OWS CALENDAR MODE Application Setting

**Topic**: Ows
**Category**: Application Settings
**Source**: Ows\Application Settings\OWS CALENDAR MODE Application Setting.md
**Generated**: 2025-10-09T10:55:23.595Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Ows

---

## Documentation Content

# OWS CALENDAR MODE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/ows_calendar_mode_param.htm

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
OWS CALENDAR MODE Application Setting

Group.  OWS

Type.  Setting

Application.

PMS

Description. This parameter offers a selection of three different modes for the fetch calendar functionality. The following modes are offered on one multiple selection screen. Please ensure that multiple modes are not selected.

NONE- This is the original calendar functionality. There are no specific rules applied and all rates will be returned in the response. The availability will be shown for all days and not each day. This mode does not evaluate BAR or channel inventory. This mode must not be combined with any single/multiple rate mode of the LOWEST mode.

Rate code - Select a single rate code to use for the calendar functionality or make a multiple selection to have all rate codes returned in the response. When selecting multiple rate codes, only a maximum of 25 rate codes will be processed for the calendar availability function. This mode must not be combined with NONE mode.

LOWEST- The rates will be returned from the lowest to the highest in the response for rates setup in this parameter. This mode must be combined with a single or with multiple rate codes.

Internal Name. OWS_CALENDAR_MODE

Property Determination.

Activation / Inactivation Rules. 

<none>

Available Values.

Select the down arrow and choose from one of the following:

NONE
LOWEST
Rate code - List of channel rate codes
See above description for details.

Add On Licenses/Country Specifics.

OPW_500 Opera Web Services add-on license.

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

<none>

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

<none>
