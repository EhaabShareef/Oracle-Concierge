# GDPDU 5 Export Index File (GDPDU INDEX DAY)

**Topic**: Gdpdu 5
**Category**: Data Exchange
**Source**: Gdpdu 5\Data Exchange\GDPDU 5 Export Index File (GDPDU_INDEX_DAY).md
**Generated**: 2025-10-09T10:55:19.882Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Gdpdu 5

---

## Documentation Content

# GDPDU 5 Export Index File (GDPDU_INDEX_DAY)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/gdpdu_5_index_file.htm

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
GDPDU 5 Export Index File (GDPDU_INDEX_DAY)

Available when the Exports>Country Exports application parameter is set to Y, the GDPDU 5 Export Index File declares the structure of the GDPDU Export Files and also defines the split of the actual storage files (e.g., Sequence, Number of Files, Number of DVD's, etc.).

Created after all of the GDPDU Exports have been generated, this XML File exists on the CD/DVD that contains the exports or exists on the 1st CD/DVD should multiple exist to hold all of the GDPDU Exports for the requested date period.

File Type

GDPDU_INDEX_DAY
File Description

GDPDU 5 Export Index File
Export Source

RESORT
Source Description

Property Details
Pre Export Procedure

exp_create_gdpdu.pre_export('GDPDU_INDEX')
Post Export Procedure

exp_create_gdpdu.post_export('GDPDU_INDEX')
Parameter Form

exp_by_daterange
File Name Formula

'index'
File Extn Formula

'xml'
Filter Condition

resort = pms_p.resort

See the full GDPDU 5 Export Index File Data Definition

Sample GDPDU 5 Export Index File Data
