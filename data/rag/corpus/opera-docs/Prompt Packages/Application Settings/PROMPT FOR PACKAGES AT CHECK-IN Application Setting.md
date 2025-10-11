# PROMPT FOR PACKAGES AT CHECK-IN Application Setting

**Topic**: Prompt Packages
**Category**: Application Settings
**Source**: Prompt Packages\Application Settings\PROMPT FOR PACKAGES AT CHECK-IN Application Setting.md
**Generated**: 2025-10-09T10:55:24.700Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Prompt Packages

---

## Documentation Content

# PROMPT FOR PACKAGES AT CHECK-IN Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/prompt_packages_at_checkin_param.htm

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
PROMPT FOR PACKAGES AT CHECK-IN Application Setting

Group.  FRONT DESK

Parameter

Application.

PMS

Description. Prompt to attach packages to the reservation during the check in process.

Internal Name. PROMPT_PACKAGES_AT_CHECKIN

Property Determination. When the Front Desk>Prompt for Packages at Check-in application parameter is set to Y, the following prompt appears during the check-in process: "Do you wish to add packages to this reservation?" Replying Yes takes you to the Packages screen where packages may be selected and added to the reservation. When the Packages screen is closed, the check-in process continues. Replying No will continue with the check-in process.

Activation / Inactivation Rules. 

<none>

Available Values.

Y (Yes)

N (No) Default

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Packages

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

Prompt controlled by Popup Blockers (Configuration>Setup>Screen Design>Popup Blockers).

The prompt enabled by this parameter does not appear when auto check-in is used (e.g., auto-check-in of sharers or auto check-in of groups.

This feature is not available for Kiosk check-in.
