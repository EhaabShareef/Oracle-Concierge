# REPORT APPLICATION SERVER NAME Application Setting

**Topic**: Report
**Category**: Application Settings
**Source**: Report\Application Settings\REPORT APPLICATION SERVER NAME Application Setting.md
**Generated**: 2025-10-09T10:55:25.566Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Report

---

## Documentation Content

# REPORT APPLICATION SERVER NAME Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/report_application_server_name_param.htm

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
REPORT APPLICATION SERVER NAME Application Setting

Group.  GENERAL

Type.  Setting

Application.  PMS

                   S&C

                   ORS (Global)

Description.  The name of the application server that is used for generating Reports, Faxes, E-Mails and Exports files directly from the database as well as generating XML files for Fiscal Printing. If the default port is not used for the application server, it is necessary to add the correct port number to the application server name.

Internal Name. REPORT_APPLICATION_SERVER_NAME

Property Determination. This setting must be defined for a fax interface to work at a property. It is also required for the BI Publisher BEO. If a value is not defined and a user attempts to send a fax or invoke any process where this setting needs to be configured, then the message Fax/E-mail Delivery Setup is not configured will be displayed.

Note: This value defined for this application setting will have no effect on Confirmation Letter Customization (Reservation Options>Confirmation>Customize) and their sending process.

Activation / Inactivation Rules. 

<none>

Available Values.

Enter the name of the application server that will be used for report generation. If the default port is not used for the application server, it is necessary to add the correct port number.

For example, if the application server URL is http://operaserver and the non-default port number is 4401, enter operaserver:4401.

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Miscellaneous>Reports

Back Office Interface

Cashiering>Fiscal Folio Printing

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

Only one server name can be entered as a value for this field because one server is used for the reports processing.
