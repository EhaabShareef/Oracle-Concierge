# COUNTRY STATISTICS CHECK FLOW Application Setting

**Topic**: Country Statistics
**Category**: Application Settings
**Source**: Country Statistics\Application Settings\COUNTRY STATISTICS CHECK FLOW Application Setting.md
**Generated**: 2025-10-09T10:55:17.315Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Country Statistics

---

## Documentation Content

# COUNTRY STATISTICS CHECK FLOW Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/country_statistics_check_value_param.htm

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
COUNTRY STATISTICS CHECK FLOW Application Setting

Group.  END OF DAY

Type. Setting

Application. PMS

Description.  Activate the country check routine.

Do you want the End of Day Routine and/or Check In  to verify all guests that have are in house and inform user of all profiles that do not have a country defined? Running a Daily Statistics report (nadailystat.rep) displays a list of all the in-house guests that do not have a country code or a state code attached to their profiles and allows the user to enter missing country and state codes to complete a proper address for the profile. OPERA also checks for country and state code entries for accompanying guests. If an entry is missing, select the Edit button to enter the missing country code and/or state code to complete an address for the profile. The profiles will be updated with the information entered. However, the users can select Close and continue the End of Day Sequence if they do not care to verify the country statistics.

Internal Name. COUNTRY_CHECK

Property Determination. Based on the entry in the setting, the country stat check will display those profiles of checked in guests that still have that entry in the country field.

Activation / Inactivation Rules. 

<none>

Available Values.

NO COUNTRY CHECK

 

CHECK IN/END OF DAY

 

END OF DAY

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

COUNTRY STATISTICS CHECK VALUE

Affected Areas

Menus / Screens / Fields.

<none>

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
