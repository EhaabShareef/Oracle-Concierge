# Menu Translation Report (REP MENU TRANSLATION.REP with REP MENU TRANSLATION.FMX)

**Topic**: Menu
**Category**: Reports
**Source**: Menu\Reports\Menu Translation Report (REP_MENU_TRANSLATION.REP with REP_MENU_TRANSLATION.FMX).md
**Generated**: 2025-10-09T10:55:21.987Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Menu

---

## Documentation Content

# Menu Translation Report (REP_MENU_TRANSLATION.REP with REP_MENU_TRANSLATION.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/rep_menu_translation_help.htm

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
Menu Translation Report (REP_MENU_TRANSLATION.REP with REP_MENU_TRANSLATION.FMX)

This report is useful in properties that are using translation of catering menus into other languages. It allows auditing of the translation process and should be run periodically to make sure that all menus have been translated, especially if any have been added or changed.
Selection Criteria

Property. This report can be printed across multiple properties in a multi-property environment.

Menu Class. Select menu classes to include in the report.

Menu Name. Select specific menus by name to include in the report.

Language. Select a language to check translation for. This field must be populated in order to get the required information on the reportï¿½(empty does not mean ALL in this case).

Print Non Translated Items only. If checked, only those menus and menu items that have not yet been translated into the selected language will print on the report.

Show Non Translated Fields. If checked, the words ‘NON TRANSLATED’ will print in place of the translation for those menus and menu items that have not yet been translated. If not checked, the area for translation will be left blank.

Sort Order. This report can be sorted in Menu Class + Menu Name order or in Menu Class + Article Number order.
Report Data

The report will print in alphabetic order as selected on the report order form. Information on the report include: Article Number, Menu Name in base language, Menu Item Namesï¿½for those menu items that are part of the menu in base language, price, serving, restriction, Language selected on the report form.
