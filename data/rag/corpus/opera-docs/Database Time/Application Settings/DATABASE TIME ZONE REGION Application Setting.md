# DATABASE TIME ZONE REGION Application Setting

**Topic**: Database Time
**Category**: Application Settings
**Source**: Database Time\Application Settings\DATABASE TIME ZONE REGION Application Setting.md
**Generated**: 2025-10-09T10:55:17.757Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Database Time

---

## Documentation Content

# DATABASE TIME ZONE REGION Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/database_timezone_region_param.htm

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
DATABASE TIME ZONE REGION Application Setting

Group.   GENERAL

Type.  Setting

Application.  PMS
                     S&C
                     ORS (Global)

Description.  Time zone region where the Database server is physically located. System Date will be considered in the specified time zone region.

Internal Name. DATABASE_TIMEZONE_REGION

Property Determination. This setting to be defined in the event that the Database server is located in a different time zone that the properties is hosts.

Activation / Inactivation Rules. 

If the Activity > Use Time Zones for Activities application parameter is set to Y, the Database Time Zone Region setting cannot be changed.

Available Values.

Configured Time Zones, excluding those time zones marked inactive, Time Zones provided via SID data

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Configuration > Property > Property Details

Miscellaneous > User Activity Log

Cashiering > Billing > Edit a posting

Cashiering > Billing > Folio where the actual_posting_date_time merge code is used.

Configuration > Setup > Time Zone Regions (visible in ORS)

Reservation Actions displayed within Reservation Changes and User Activity Log

Reports & Report Forms.

<none>

Permissions.

TIMEZONE_REGION permission visible only in ORS

Notes.

This application setting has no control over the Time Stamp that is displayed on reports.
