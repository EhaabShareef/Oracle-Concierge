# GDPDU 3 Folios Export (GDPDU FOLIO DAY)

**Topic**: Gdpdu 3
**Category**: Data Exchange
**Source**: Gdpdu 3\Data Exchange\GDPDU 3 Folios Export (GDPDU_FOLIO_DAY).md
**Generated**: 2025-10-09T10:55:19.876Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Gdpdu 3

---

## Documentation Content

# GDPDU 3 Folios Export (GDPDU_FOLIO_DAY)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/gdpdu_3_folios_export.htm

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
GDPDU 3 Folios Export (GDPDU_FOLIO_DAY)

Available when the Exports>Country Exports application parameter is set to Y, the GDPDU 3 Folios export reflects all folios that were generated, including Accounts Receivable (AR) folios, in a defined date range.

File Type

GDPDU_FOLIO_DAY
File Description

GDPDU 3 Folios
Export Source

EXP_GDPDU_FOLIO
Source Description

Export View for GDPDU Folio Export
Pre Export Procedure

exp_create_gdpdu.pre_export('GDPDU_FOLIO')
Post Export Procedure

exp_create_gdpdu.post_export('GDPDU_FOLIO')
Parameter Form

exp_by_daterange
File Name Formula

'GDPDU_FOLIO'
File Extn Formula

'csv'

See the full GDPDU 3 Folios Export Data Definition

Sample GDPDU 3 Folios Export Data
