# FUNCTION DIARY QUERY PMS RESERVATIONS Application Setting

**Topic**: Function Diary
**Category**: Application Settings
**Source**: Function Diary\Application Settings\FUNCTION DIARY QUERY PMS RESERVATIONS Application Setting.md
**Generated**: 2025-10-09T10:55:19.775Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Function Diary

---

## Documentation Content

# FUNCTION DIARY QUERY PMS RESERVATIONS Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/function_diary_query_pms_reservations_param.htm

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
FUNCTION DIARY QUERY PMS RESERVATIONS Application Setting

Group.  CATERING

Type.  Parameter

 

Application.  S&C

Description.  If set to "Y" the function diary will query for PMS reservations every time the function diary is opened.

Internal Name. FUNCTION_DIARY_QUERY_PMS_RESERVATION

Property Determination.  If a room is configured to double as a meeting room (that is, if the Can Be Meeting Room flag is selected on the Room configuration screen), a PMS reservation against the room can impact its availability for catering functions. When using the Function Diary to review and set up catering events, it may be desirable to know when such rooms are reserved for PMS guests. Because querying for a PMS reservation involves performance overhead, the property might not want to query PMS reservation automatically, especially if its Can Be Meeting Room rooms are only rarely used for catering functions.

Activation / Inactivation Rules. 

<none>

Available Values.

Y (Yes)

N (No)

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

This parameter is automatically set to Y when the property has configured at least one room with the Can Be Meeting Room flag selected.

Affected Areas

Menus / Screens / Fields.

Function Diary

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
