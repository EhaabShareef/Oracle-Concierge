# DO NOT ALLOW DATA LEADS Application Setting

**Topic**: Do Not
**Category**: Application Settings
**Source**: Do Not\Application Settings\DO NOT ALLOW DATA LEADS Application Setting.md
**Generated**: 2025-10-09T10:55:18.335Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Do Not

---

## Documentation Content

# DO NOT ALLOW DATA LEADS Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/DO_NOT_ALLOW_DATA_LEADS_param.htm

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
DO NOT ALLOW DATA LEADS Application Setting

Group.  LEADS

Type.  Parameter

Application.

PMS

S&C

ORS

Description. Use of this parameter specifies that the receiving property is NOT using an OPERA S&C system, or is unwilling to receive DATA Leads even though OXI communication for bookings and other data elements may be configured and active. When this parameter is active the following options are disabled for this property:

Data Lead sending is turned off.
Data Contacts cannot be configured.
Confirming Leads for this the property will NOT convert them to bookings and/or send them as data to remote properties.
Internal Name.  DO NOT ALLOW DATA LEADS

Property Determination.

Activation / Inactivation Rules. 

If Data Contacts already exist for the property, this parameter cannot be set to Y.

Available Values.

Y/N

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Property Details>Hotel Contacts Tab

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

This only applies to remote properties. Data lead sending cannot be deactivated for local properties. This is a property specific application parameter within the central system configuration.
