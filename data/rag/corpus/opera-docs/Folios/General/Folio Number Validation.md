# Folio Number Validation

**Topic**: Folios
**Category**: General
**Source**: Folios\General\Folio Number Validation.md
**Generated**: 2025-10-09T10:55:19.628Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Folios

---

## Documentation Content

# Folio Number Validation

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/folio_number_validation_preprintdoc.htm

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
Folio Number Validation

The Cashiering>Folio Number Validation application parameter becomes available based on the country code. When this parameter is set to Y, OPERA provides additional screens so that you can verify the folio number when you are working with pre-printed folio forms.

When you print a folio (e.g., an interim bill or during check out), the following message appears after you have posted payment: 'Did the Folio Print Successfully?'

If the folio did not print successfully and you need to retry, select No to adjust the printer and reprint.

If the folio printed successfully, select Yes to validate the next folio number.

Queue Name. Folio printer queue that identifies the printer used to generate the folio. View only.

Folio No. The left number (view only) shows the last folio number to be successfully printed and validated. Match this number with the right number which should show the number of the folio you just printed. If you need to adjust the right number (e.g., because of damaged pre-printed forms) you can advance Folio No. to a higher number, but not to a lower number.

No. of Pages. Enter the number of pages in the folio you just printed. For example, if the folio you just printed had 5 pages, enter 5 in the No. of Pages field. This will automatically advance the folio number for the first page of the next folio to be printed.
