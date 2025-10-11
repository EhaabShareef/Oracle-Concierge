# Menu Item Translation Report (REP MENUITEM TRANSLATION.REP with REP MENUITEM TRANSLATION.FMX)

**Topic**: Menu Items
**Category**: Reports
**Source**: Menu Items\Reports\Menu Item Translation Report (REP_MENUITEM_TRANSLATION.REP with REP_MENUITEM_TRANSLATION.FMX).md
**Generated**: 2025-10-09T10:55:22.005Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Menu Items

---

## Documentation Content

# Menu Item Translation Report (REP_MENUITEM_TRANSLATION.REP with REP_MENUITEM_TRANSLATION.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/rep_menuitem_translation_help.htm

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
Menu Item Translation Report (REP_MENUITEM_TRANSLATION.REP with REP_MENUITEM_TRANSLATION.FMX)

This report is useful in properties that are using translation of catering menu items into other languages. It allows auditing of the translation process and should be run periodically to make sure that all menu items have been translated, especially if any have been added or changed.
Selection Criteria

Property. The report can be printed across multiple properties in a multi-property environment.

Menu Item Class. Select menu item classes to include in the report.

Menu Item Name. Select specific menu items by name to include in the report.

Revenue Type. Select catering revenue types. Only menu items that are linked to one of selected revenue types will print on the report.

Language. Select a language to check translation for. This field must be populated in order to get the required information on the report (empty does not mean ALL in this case).

Print Non Translated Menu Items only. If checked, only those menu items that have not yet been translated into the selected language will print on the report.

Show Non Translated Fields. If checked, the words 'NON TRANSLATED' will print in place of the translation for those menu items that have not yet been translated. If not checked, the area for translation will be left blank.

Sort Order. The report can be sorted in Menu Item Class + Menu Item Name order or in Menu Item Class + Article Number order.
Report Data

The report will print in alphabetic order as selected on the report order form. Information on the report include: Article Number, Revenue Type, Master (base) language, Language selected on the report form.
