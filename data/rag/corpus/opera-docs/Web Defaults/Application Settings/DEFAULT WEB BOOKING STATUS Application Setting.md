# DEFAULT WEB BOOKING STATUS Application Setting

**Topic**: Web Defaults
**Category**: Application Settings
**Source**: Web Defaults\Application Settings\DEFAULT WEB BOOKING STATUS Application Setting.md
**Generated**: 2025-10-09T10:55:29.044Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Web Defaults

---

## Documentation Content

# DEFAULT WEB BOOKING STATUS Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/default_web_booking_status_param.htm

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
DEFAULT WEB BOOKING STATUS Application Setting

Group.  OWS

Type.  Setting

Application.

PMS

S&C

ORS

Description. The Business Block Status for business blocks created via the Web.

Internal Name. DEFAULT_WEB_BOOKING_STATUS

Property Determination. The value defined for this application setting will be used by default for the Booking Status of the business block when it has been created via the web using CreateBlock or MeetingCreateEvent and if status has not been included in the request.

Activation / Inactivation Rules. 

This application setting is only available when the WCS_<version number> OPERA OWS for Sales & Catering or WCC_<version number> OWS for Sales & Catering license is active.

Available Values.

Lists all DEDUCT Status Codes.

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

 

If a value is not defined for this application setting and BlockStatus is not included in the message, then the business block cannot be created.
