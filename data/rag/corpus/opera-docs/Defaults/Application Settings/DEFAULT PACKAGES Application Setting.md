# DEFAULT PACKAGES Application Setting

**Topic**: Defaults
**Category**: Application Settings
**Source**: Defaults\Application Settings\DEFAULT PACKAGES Application Setting.md
**Generated**: 2025-10-09T10:55:17.949Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Defaults

---

## Documentation Content

# DEFAULT PACKAGES Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/default_packages_param.htm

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
DEFAULT PACKAGES Application Setting

Group.  RESERVATIONS

Type.  Setting

Application. 

PMS

SC

ORS

Description.  Packages that will be posted during the End of Day if the reservation has no rate code.

Property Determination. The packages you select here will be added automatically to all new reservations which do not have a rate code. A default package cannot be removed from this application setting if the package has been attached to a non-rate-code reservation that is in-house. You may add new packages to the default packages list at any time; the added packages will be attached "retroactively" to reservations that have already been made. However, if the reservation is already checked in and the package added to the application setting has a same-day allowance, the allowance is created only during night audit and package profit/loss is posted during night audit.

Packages attached to the reservation via the Default Packages application setting cannot be removed from the non-rate-code in-house reservation even if the packages are excluded by selecting the Exclude feature on the Packages Edit screen.

When the Packages button is selected on the Business Blocks or Quick Business Blocks New or Edit screens, the default packages selected here display in the Packages screen. The Packages label will be blue, indicating that default packages are attached.

Activation / Inactivation Rules. 

<none>

Available Values.

All non- group packages

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Reservations > New or Edit > Packages LOV > Packages screen
Business Block or Quick Business Block > New or Edit > Packages Ellipsis > Packages screen

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

<none>
