# ADDRESS CLEANSING SYSTEM Application Setting

**Topic**: Address Cleansing
**Category**: Application Settings
**Source**: Address Cleansing\Application Settings\ADDRESS CLEANSING SYSTEM Application Setting.md
**Generated**: 2025-10-09T10:55:13.811Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Address Cleansing

---

## Documentation Content

# ADDRESS CLEANSING SYSTEM Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/address_cleansing_system_param.htm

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
ADDRESS CLEANSING SYSTEM Application Setting

Group.  Profiles

Type.  Setting

Application. PMS

                  S&C

                  ORS

Description. Which third-party address cleansing system is interfaced to OPERA.

Internal Name. ADDRESS_CLEANSING_SYSTEM

Property Determination.

Activation / Inactivation Rules. 

<none>

Available Values.

ADDRESSDOCTORV4

ADDRESSDOCTORV5

GROUP1CODE1

QAS

SAP DATA SERVICES

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

The Profiles>Address Cleansing application function and Profiles>Address Cleansing Timeout application setting are available only when a value has been selected here for the application setting Profiles>Address Cleansing System.

Affected Areas

Menus / Screens / Fields.

Quick Address Setup, Address Doctor Setup, or Group1Code1 Setup, as appropriate, will be available from the Configuration>Profiles menu options when any value is selected for this application setting.
If the value is set to ADDRESSDOCTORV5, the field Address Doctor Script LOV appears on the Configuration>Profile>Geographical Data>Languages>Edit>screen.

Reports & Report Forms.

<none>

Permissions.

Profile Config>Address Cleansing Setup permission controls user's ability to configure the address cleansing system.

Other Areas.

When an ADDRESSDOCTOR value is selected, the following application settings become available in the Profiles group: Address Doctor Modes, Address Doctor Country Codes, Address Doctor Batch Clean Days, Address Doctor Max Batch Process Time, and Address Doctor Profile Types. These are discussed in their own Help topics.
