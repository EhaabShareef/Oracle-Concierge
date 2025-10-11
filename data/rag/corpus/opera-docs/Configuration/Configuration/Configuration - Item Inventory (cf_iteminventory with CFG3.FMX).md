# Configuration - Item Inventory (cf iteminventory with CFG3.FMX)

**Topic**: Configuration
**Category**: Configuration
**Source**: Configuration\Configuration\Configuration - Item Inventory (cf_iteminventory with CFG3.FMX).md
**Generated**: 2025-10-09T10:55:16.702Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Configuration

---

## Documentation Content

# Configuration - Item Inventory (cf_iteminventory with CFG3.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/cf_iteminventory_help.htm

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
Configuration - Item Inventory (cf_iteminventory with CFG3.FMX)

The Item Inventory report is available in Miscellaneous>Reports only if the Setup>Application Settings>Reservations Group>Item Inventory Function is active for the property.

Note: When the OPR <version number> ORS license code is active, the Select Property screen appears prior to the CFG3.FMX screen.  Choose the property you want to view and select the OK button.  The CFG3.FMX screen appears.

The configuration report for Item Inventory will display all Items that have been configured for the property. The ability to filter on a specific date range, Item Group and Item are available to streamline the information returned.

When the function Item Inventory is activated, OPERA will automatically create an Item Group of ‘Housekeeping’ and two Items of ‘Xtra Beds’ and ‘Cribs’.

Items are configured PMS and ORS in System Configuration>Reservations>Item Inventory Setup.
Selection Criteria

From Date and To Date. Filter on specific dates that an Item is configured. These fields will default to blank to return all Items configured in the Property.

Item Group. A list of all Item Groups configured for your property. The default is with ‘All’ Item Groups selected.

Item. A list of all Items configured for your property. The default is with ‘All’ items selected.
