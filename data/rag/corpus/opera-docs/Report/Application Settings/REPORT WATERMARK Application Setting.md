# REPORT WATERMARK Application Setting

**Topic**: Report
**Category**: Application Settings
**Source**: Report\Application Settings\REPORT WATERMARK Application Setting.md
**Generated**: 2025-10-09T10:55:25.573Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Report

---

## Documentation Content

# REPORT WATERMARK Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/report_watermark_param.htm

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
REPORT WATERMARK Application Setting

Group.  GENERAL

Type.  Parameter

Application.

PMS

ORS

S&C

OVOS

Description. Option to add a watermark to all reports created in PDF format. This can be configured on a global, report group or individual report level.

Internal Name. REPORT_WATERMARK

Property Determination. Would you like to set a watermark for a single report, a report group, or all the reports? For example, a property may want to set up a watermark of ‘Training’ for their properties in a training environment. This parameter gives the ability to do that in order to quickly differentiate between reports from actual production properties versus training properties .

Activation / Inactivation Rules. 

<none>

Available Values.

Y-Yes

N-No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

When this application parameter is set to Y the watermark functionality is available for all reports and report groups.

If this application parameter is set to N and the Cashiering > Folio Copy Legend application setting is set to W, the watermark folio copy legend is available only for report groups Folios, AR Folios, Post It Folios, and Passerby Folios.

If this application parameter is set to Y and the Cashiering > Folio Copy Legend application setting is set to W, the watermark set up will be appended to the Folio Copy Legend.

Affected Areas

Menus / Screens / Fields.

Configuration > Setup > Reports Setup > Watermark

Configuration > Setup > Reports Setup > Report Groups > Edit

Configuration > Setup > Reports Setup > Reports > Edit

Reports & Report Forms.

All Reports

Permissions.

<none>

Notes.

<none>
