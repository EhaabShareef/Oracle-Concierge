# Auto Folio Settlement Types

**Topic**: Auto Folio
**Category**: General
**Source**: Auto Folio\General\Auto Folio Settlement Types.md
**Generated**: 2025-10-09T10:55:14.619Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Auto Folio

---

## Documentation Content

# Auto Folio Settlement Types

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/direct_bill_batch_types_1.htm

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
Auto Folio Settlement Types

An auto folio settlement type (Configuration > Cashiering > Auto Folio Settlement Types) can be associated with a profile to allow folios to be automatically settled every X number of days during the Night Audit or manually settled via the Batch Folio option. (Auto folio settlement types are assigned to profiles using the Auto Folio Settlement Type field on the Profile screen's More Fields tab.) This configuration option is available when the Cashiering > Auto Folio Settlement function is set to Y.

To print auto folio settlement folios, select Cashiering > Cashier Functions > Batch Folios. You can then select the Auto Folio Settlement option and specify the auto folio settlement type you want to print. All profiles having that type and having a "last printed" date within the range you specify will be printed.

To set up auto folio settlement types, provide the following information:

Code. The auto folio settlement type code ( e.g., LOCAL, FOREIGN, IND, TRAVEL).

Description. The auto folio settlement type code description (Local, Foreign, Individual, Travel Agent).

Sequence. Enter a sequence number, if desired. The sequence number determines the order in which the interest codes appear in the Auto Folio Settlement Types list.

See Also

Batch Folios
