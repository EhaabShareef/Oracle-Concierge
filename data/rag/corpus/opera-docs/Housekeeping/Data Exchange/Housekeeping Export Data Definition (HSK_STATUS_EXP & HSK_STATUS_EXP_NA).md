# Housekeeping Export Data Definition (HSK STATUS EXP & HSK STATUS EXP NA)

**Topic**: Housekeeping
**Category**: Data Exchange
**Source**: Housekeeping\Data Exchange\Housekeeping Export Data Definition (HSK_STATUS_EXP & HSK_STATUS_EXP_NA).md
**Generated**: 2025-10-09T10:55:20.436Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Housekeeping

---

## Documentation Content

# Housekeeping Export Data Definition (HSK_STATUS_EXP & HSK_STATUS_EXP_NA)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/hsk_status_exp_data_definition.htm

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
Housekeeping Export Data Definition (HSK_STATUS_EXP & HSK_STATUS_EXP_NA)

The Housekeeping Export can be configured to automatically generate and transmit to the application server during the Night Audit procedure in OPERA. But this export can be manually run by selecting Miscellaneous>File Export>General or Configuration>External>Export Files. This export file is available on-demand, to allow for local resources to produce more up to the minute information. The file transfer from OPERA to the database is completed by using the OPERA OXI_HUB Interface, with an HTTP address that can be configured for the actual export file itself (see Export Files for details).

HSK_STATUS_EXP & HSK_STATUS_EXP_NA File Header and Detail Data

See the Housekeeping Export File Header and Detail Data

See Also

Export Files
