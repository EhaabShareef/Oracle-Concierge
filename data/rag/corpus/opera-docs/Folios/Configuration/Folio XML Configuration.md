# Folio XML Configuration

**Topic**: Folios
**Category**: Configuration
**Source**: Folios\Configuration\Folio XML Configuration.md
**Generated**: 2025-10-09T10:55:19.610Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Folios

---

## Documentation Content

# Folio XML Configuration

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/folioconfigcodes_folioxmlconfiguration_1.htm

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
Folio XML Configuration

The Folio XML Configuration feature is available when the Cashiering > Fiscal Folio Printing application function is set to Y.

Select Configuration > Cashiering > Fiscal XML Configuration to display the Folio XML Configuration screen. This screen shows the XML tags available to identify information transferred to the fiscal printer via the fiscal folio XML files, and the response XML files returned to OPERA after each file transfer or attempted transfer.

Data is initially provided to auto-populate this screen by the local fiscal application installation program. Select the appropriate option button to display records for the XML tags related to that portion of the XML file: Folio Header, Folio Detail, or Folio Footer.

Use the up and down arrows to change the position of each element as shown in the Sequence column. You can edit the default Descriptions by highlighting a record and selecting the Edit button.  Other information shown on the Folio XML Configuration Edit screen is view-only.

Note: The up and down arrows are not available for XML_INFO, FOLIO_INFO, and COMMAND_INFO. The sequence cannot be changed for these elements. They have assigned sequences of -2, -1, and 0, respectively.

See Also

Folio Print Tasks
Folio XML Layout
Fiscal Printer Requirements
