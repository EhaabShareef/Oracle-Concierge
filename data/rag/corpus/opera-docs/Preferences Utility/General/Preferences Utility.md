# Preferences Utility

**Topic**: Preferences Utility
**Category**: General
**Source**: Preferences Utility\General\Preferences Utility.md
**Generated**: 2025-10-09T10:55:24.208Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Preferences Utility

---

## Documentation Content

# Preferences Utility

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/preferences_utility.htm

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
Preferences Utility

Prerequisites
Permissions

The following permission must be granted to user:

PROFILE PREFERENCE UTILITY
Access the Delete Preferences utility from the Utilities > Profile > Preferences Utility menu option in OPERA Utilities.

When accessing the utility, you will be prompted to enter a password. Enter the password assigned for this utility and select OK.

Use the Delete Preferences utility to delete preference types from the system. This utility will remove the selected preference types from configuration, profiles, and all reservations with which it is linked. The preferences may be global or property level. The Delete Preferences utility may also be used to convert a property specific preference to global.

Note: Since the deletion of the preference types will require a lock of several records, be sure all users are logged off during this process. To completely remove the selected preference types from the system, you will need to run this utility for both ORS and PMS.
Delete Preferences Screen
Search Options

Delete. Select to delete Global or Property Specific preference types from the system.

Property Specific to Global. Select to transition a  property specific preference to a global preference. See Property Specific to Global details below.

Global. Available when the Delete option button is selected, select to display global preferences.

Property. Available when the Delete option button is selected, select to display property specific preferences. When selected, a property field will display. Select the down arrow to open the Property list of values and choose a property.
Results Grid

Operation. The operations that were performed.

Status. The operation statuses.

Preference Type. The preference types.

Preference. The preference codes.
Property Specific to Global

Select the Property Specific to Global option button to convert property specific preferences to global. To convert a property specific preference to global, choose the Select button to open the list of property specific preferences and select preferences to convert. Select OK to convert the property specific preferences to global.
Buttons

Scheduler. Select to open the OPERA Scheduler and monitor the process of the delete preferences job.

OK. Select to run the utility. Depending on your selection, a job will run in the OPERA Scheduler to delete a preference type or to convert a property specific preference to global.

See Also

OPERA Scheduler
Delete Membership Type Utility
