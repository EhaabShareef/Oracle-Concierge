# General Arrivals Export Data Definition (GENERIC ARRIVALS)

**Topic**: General
**Category**: Data Exchange
**Source**: General\Data Exchange\General Arrivals Export Data Definition (GENERIC_ARRIVALS).md
**Generated**: 2025-10-09T10:55:19.921Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: General

---

## Documentation Content

# General Arrivals Export Data Definition (GENERIC_ARRIVALS)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/generic_arrivals_data_definition.htm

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
General Arrivals Export Data Definition (GENERIC_ARRIVALS)

The Generic Arrivals Export is automatically generated and transmitted to the application server during the Night Audit procedure in OPERA. But this export can be manually run by selecting Miscellaneous>File Export>General or Configuration>External>Export Files. This export file is available on-demand, to allow for external and local resources to produce more up to the minute information in case of an emergency. The file transfer from OPERA to the database is completed by using the OPERA OXI_HUB Interface, with an HTTP address that is setup for the actual export file itself (see Export Files for details).

GENERIC_ARRIVALS File Header and Detail Data

See the General Arrivals Export File Header and Detail Data

See Also

Export Files
