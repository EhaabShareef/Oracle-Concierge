# OBI REPORTING YEAR MODE Application Setting

**Topic**: Oracle Business Intelligence
**Category**: Application Settings
**Source**: Oracle Business Intelligence\Application Settings\OBI REPORTING YEAR MODE Application Setting.md
**Generated**: 2025-10-09T10:55:23.304Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Oracle Business Intelligence

---

## Documentation Content

# OBI REPORTING YEAR MODE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/obi_reporting_year_mode_param.htm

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
OBI REPORTING YEAR MODE Application Setting

Group.  OBI

Type.  Setting

Application.

PMS

ORS

S&C

Description. Valid selections are CY, FY & BOTH.

If blank, this setting will default to the Calendar Year (CY)

CY = Calendar Year only: No aggregation will be done at the Fiscal Year Level.

FY= Fiscal/Financial Year only: New folders will show in the UI for the relevant FY measures and attributes. No aggregation will be done for these measures & attributes at the Calendar Year level

Both = New folders will show in the UI for the relevant FY measures and attributes. Aggregation will be done for these measures & attributes at both the Calendar Year and the Fiscal Year levels.

Internal Name. OBI_REPORTING_YEAR_MODE

Property Determination. By defining a value in this application setting, the property can choose to report in Calendar Year, Financial Year, or in both Calendar and Financial Year in OBI.

Activation / Inactivation Rules. 

OPI_BUIP_<version number>OPERA BI for single property must be active

OPB_<version number>OPERA BI for multiple property must be active

Available Values.

CY = Calendar Year Only

FY = Fiscal Year Only

BOTH = Calendar Year and Fiscal Year

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Block History Cube

Calendar Events Cube

Company Cube

Daily Summary Cube

Financial History Cube

Future Reservations Cube

Guest Cube

POS Cube

Request Cube

Reservation History Cube

Reservation History Month Cube

Reservation Pace Cube

Reservation Pace Month Cube

Stay Cube

Travel Agent Cube

Turnaway Cube

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

<none>
