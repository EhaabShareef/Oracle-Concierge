# DEFAULT WEB BOOKING RATE CODE Application Setting

**Topic**: Web Defaults
**Category**: Application Settings
**Source**: Web Defaults\Application Settings\DEFAULT WEB BOOKING RATE CODE Application Setting.md
**Generated**: 2025-10-09T10:55:29.041Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Web Defaults

---

## Documentation Content

# DEFAULT WEB BOOKING RATE CODE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/default_web_booking_rate_code_param.htm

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
DEFAULT WEB BOOKING RATE CODE Application Setting

Group.  OWS

Type.  Setting

Application.

PMS

S&C

ORS

Description. The Rate Code used for business blocks created via the Web without sleeping rooms.

Internal Name. DEFAULT_WEB_BOOKING_RATE_CODE

Property Determination. When a business block is created via the web using CreateBlock or when a business block without rooms is created using MeetingCreateEvent, the Rate Code value that is defined here will be used by default.

Activation / Inactivation Rules. 

This application setting is only available when the WCS_<version number> OPERA OWS for Sales & Catering or WCC_<version number> OWS for Sales & Catering license is active.

Available Values.

Lists all active Rate Codes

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

Notes.

When the Blocks>Rate Code Mandatory Block Header application parameter is set to Y, if a value is not defined for this application setting, then the business block cannot be created using MeetingCreateEvent.
