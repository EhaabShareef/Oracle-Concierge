# CACHED OWS GENERAL AVAILABILITY Application Setting

**Topic**: Cached Ows
**Category**: Application Settings
**Source**: Cached Ows\Application Settings\CACHED OWS GENERAL AVAILABILITY Application Setting.md
**Generated**: 2025-10-09T10:55:15.550Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Cached Ows

---

## Documentation Content

# CACHED OWS GENERAL AVAILABILITY Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/cached_general_availability_param.htm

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
CACHED OWS GENERAL AVAILABILITY Application Setting

Group.  OEDS

Type.  Parameter

Application.

PMS

ORS (global)

Description. Allows the caching of general availability results in a cache schema when a request is made. This allows for a faster response when the same request is made again.

Internal Name. CACHED_AVAILABILITY_PRICE

Property Determination.

Activation / Inactivation Rules. 

Parameter can NOT be activated using Setup>Application Settings menu option. When user tries to activate the parameter through OPERA, a message will be displayed. To activate caching functionality, the user needs to run Opera_Smt and select the Activate Cache button. When user selects the Activate Cache button, it enables the Cached OWS General Availability parameter in OPERA and creates a cache schema with related tables. If user wants to leave the cache schema and tables, selecting the Remove Cache button on the Opera_Smt will turn off the cache.

Cached OWS General Availability parameter can be turned off through Setup>Application Settings by setting the value to N.

Available Values.

Y-Yes

N-No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

<none>

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
