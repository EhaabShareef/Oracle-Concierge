# Item Translation Report (REP ITEM TRANSLATION.REP with REP ITEM TRANSLATION.FMX)

**Topic**: Item
**Category**: Reports
**Source**: Item\Reports\Item Translation Report (REP_ITEM_TRANSLATION.REP with REP_ITEM_TRANSLATION.FMX).md
**Generated**: 2025-10-09T10:55:21.045Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Item

---

## Documentation Content

# Item Translation Report (REP_ITEM_TRANSLATION.REP with REP_ITEM_TRANSLATION.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/rep_item_translation_help.htm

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
Item Translation Report (REP_ITEM_TRANSLATION.REP with REP_ITEM_TRANSLATION.FMX)

This report is useful in properties that are using translation of catering items into other languages. It allows auditing of the translation process and should be run periodically to make sure that all resources have been translated, especially if items have been added or changed.
Selection Criteria

Property. Available when OPS_MHT2 license is active. Choose the property for which the report should be printed.

Item Class. Select item classes to include in the report.

Item Name. Select specific items by name to include in the report.

Revenue Type. Select catering revenue types. Only items that are linked to one of selected revenue types will print on the report.

Language. Select a language to check translation for. Should be entered to get the required information on the report  (empty does not mean ALL in this case).

Print non translated Items only. If checked, only those items that have not yet been translated into the selected language will print on the report.

Show non translated fields. If checked, the words ‘NON TRANSLATED’ will print in place of the translation for those items that have not yet been translated. If not checked, the area for translation will be left blank.

Sort order. The report can be sorted in Item Class + Item Name order or in Item Class + Article Number order.
Report Data

The report will print in alphabetic order as selected on the report order form. Information on the report include: Article Number, Revenue Type, Master (base) language, Language selected on the report form.
