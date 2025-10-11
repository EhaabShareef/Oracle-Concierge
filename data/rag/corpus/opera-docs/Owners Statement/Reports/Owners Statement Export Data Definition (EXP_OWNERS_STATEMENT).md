# Owners Statement Export Data Definition (EXP OWNERS STATEMENT)

**Topic**: Owners Statement
**Category**: Reports
**Source**: Owners Statement\Reports\Owners Statement Export Data Definition (EXP_OWNERS_STATEMENT).md
**Generated**: 2025-10-09T10:55:23.568Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Owners Statement

---

## Documentation Content

# Owners Statement Export Data Definition (EXP_OWNERS_STATEMENT)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/owners_statement_export_data_definition.htm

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
Owners Statement Export Data Definition (EXP_OWNERS_STATEMENT)

The Owners Statement Export is automatically generated and transmitted to the application server during the Night Audit procedure in OPERA. This export can be manually run by selecting Miscellaneous>File Export>General or Configuration>External>Export Files. This export file is available on-demand, to allow for external and local resources to produce more up to the minute information in case of an emergency. The file transfer from OPERA t the database is completed by using the OPERA OXI_HUB Interface, with an HTTP address that is setup for the actual export file itself (see Export Files for details).
Views Used by This Export

Owners Export View: EXP_OWNERS_STATEMENT
Pre-Export Procedure

<None>
Post Export Procedure

exp_create_data.delete_report_table(exp_create_data.get_last_report_id)
Parameter Form

EXP_OVOS
Input Parameters

From Date. Start date for the export.

To Date. End date for the export.
Filter Conditions

export_id = exp_create_data.get_last_report_id
File Name Formula

'VOS'||to_char(pms_p.business_date,'rrddd')
File Extension Formula

'VOS'

EXP_OWNER_STATEMENT File Header and Detail Data

See the Owner Statement Export File Header and Detail Data

See Also

Export Files
