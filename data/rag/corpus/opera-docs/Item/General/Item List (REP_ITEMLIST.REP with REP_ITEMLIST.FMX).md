# Item List (REP ITEMLIST.REP with REP ITEMLIST.FMX)

**Topic**: Item
**Category**: General
**Source**: Item\General\Item List (REP_ITEMLIST.REP with REP_ITEMLIST.FMX).md
**Generated**: 2025-10-09T10:55:21.038Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Item

---

## Documentation Content

# Item List (REP_ITEMLIST.REP with REP_ITEMLIST.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/rep_itemlist_help.htm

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
Item List (REP_ITEMLIST.REP with REP_ITEMLIST.FMX)

This is a catering configuration report that allows printing of all configured resource items, either in summarized form or showing every detail of the configuration.

It would typically be used during or just after initial system configuration to make sure that all items have been entered correctly into the system, or it could be used as a catering configuration audit report that is printed periodically to make sure that all configured information is still correct.
Selection Criteria

Property. Available when OPS_MHT2 license is active. Choose the property for which the report should be printed.

Print Detailed Items. Selecting Yes will print every item with every detail that has been defined on the item configuration screen as well as rates and attributes that are associates with the item. NO will print only basic item details including item name, article number, responsible department, quantity in stock and associated revenue type.

Group by Item Class. Selecting Yes will print items grouped by the item classes they belong to. No will allow further selection of a sort order in the next area.

Sort Order. Only available if the Group by Item Class option button has been set to No. Allows sorting of the configured items in either alphabetical order, by configured article number (short name) or by their associated revenue type.

Departments. Select only items that have been linked to the selected departments.

Item Class. Filter configured items by the selected item classes.
Report Data

Depending on the selection to print item details, the report is either a line report that will only show the following basic item data: including item name, article number, responsible department, quantity in stock and associated revenue type.

If details are requested, all additional information like responsible department, vendor information , associated rates and attributes are printed as well as set-up and set-down times, cost etc.
