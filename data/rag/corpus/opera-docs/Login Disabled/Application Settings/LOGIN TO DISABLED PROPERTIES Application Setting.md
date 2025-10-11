# LOGIN TO DISABLED PROPERTIES Application Setting

**Topic**: Login Disabled
**Category**: Application Settings
**Source**: Login Disabled\Application Settings\LOGIN TO DISABLED PROPERTIES Application Setting.md
**Generated**: 2025-10-09T10:55:21.369Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Login Disabled

---

## Documentation Content

# LOGIN TO DISABLED PROPERTIES Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/LOGIN_TO_DISABLED_PROPERTIES_param.htm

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
LOGIN TO DISABLED PROPERTIES Application Setting

Group.  GENERAL

Type.  Setting

Application.

PMS

S&C

Description. User Groups selected in this setting will be able to login into the properties where login is disabled.

Internal Name. LOGIN_TO_DISABLED_PROPERTIES

Property Determination. Login to the properties will be disabled based on the property selections in Utilities>Utilities>Property Config>Disable Property Login. This setting will only enable members of the selected user groups to login into the disabled properties.

Activation / Inactivation Rules. 

Select the user groups who will be allowed to login to the disabled properties.

Available Values.

User groups that were created in Setup>User Configuration>User Groups will appear for selection in the Value LOV on the User Groups Screen.

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Application Single Login Screen

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

Only specific Super Users should be allowed access to disabled properties.
Super Users should not be in the property when the property is disabled.
When exceptions are made for disabled properties, a contention may occur if certain utilities or users are actively working in the area.
