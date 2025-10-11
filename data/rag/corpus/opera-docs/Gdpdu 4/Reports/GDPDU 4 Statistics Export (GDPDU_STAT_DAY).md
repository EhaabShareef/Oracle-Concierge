# GDPDU 4 Statistics Export (GDPDU STAT DAY)

**Topic**: Gdpdu 4
**Category**: Reports
**Source**: Gdpdu 4\Reports\GDPDU 4 Statistics Export (GDPDU_STAT_DAY).md
**Generated**: 2025-10-09T10:55:19.879Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Gdpdu 4

---

## Documentation Content

# GDPDU 4 Statistics Export (GDPDU_STAT_DAY)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/gdpdu_4_stat_export.htm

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
GDPDU 4 Statistics Export (GDPDU_STAT_DAY)

Available when the Exports>Country Exports application parameter is set to Y, the GDPDU 4 Statistics export reflects statistical values for a defined date range.

Note: Values in this export can be compared to the OPERA Manager's Report.

File Type

GDPDU_STAT_DAY
File Description

GDPDU 4 Statistics
Export Source

EXP_GDPDU_STAT
Source Description

Export View for GDPDU Statistics Export
Pre Export Procedure

exp_create_gdpdu.pre_export('GDPDU_STAT')
Post Export Procedure

exp_create_gdpdu.post_export('GDPDU_STAT')
Parameter Form

exp_by_daterange
File Name Formula

'GDPDU_STAT'
File Extn Formula

'csv'

See the full GDPDU 4 Statistics Export Data Definition

Sample GDPDU 4 Statistics Export Data
