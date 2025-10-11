# Data Request

**Topic**: Data
**Category**: General
**Source**: Data\General\Data Request.md
**Generated**: 2025-10-09T10:55:17.723Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Data

---

## Documentation Content

# Data Request

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/data_request.htm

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
Data Request

Go to OXI_HUB>Utilities>Data Request

The purpose for Data Request Utility is to have data synched from OPERA PMS to the ORS, initiated from ORS side. Data Request differs from the Resync Utility in that it is requesting data from the external system, not sending data to the external systems from ORS. Offered requests are Reservations, Blocks, Rates, Packages, Profiles, key Configuration Items, Datamart and Inventory Items. Multiple modules can be flagged for requests together just by selecting the check box by each and populating the request criteria columns. Configuration responses will populate the global Template when required and the Property level.

Permissions are required to access this utility; at login provide the interface id and property. For the Reservations and Block requests there are three (3) options available. They can be selected by the option button to the left of the date fields. The other modules offer one date range criteria to use.

To initiate any Data Request select the module or modules, Start and End Criteria and OK button.

Example: Screen with request for Reservations flagged for arrival.

Explanation of keys:

Ok. This key will initiate any Data Request

Configuration requests allow selections filtered by Item Type, Level and Items.

Requests can be done for Market Group, Market Codes, Source Groups, Source Codes, Room Classes and Room Types.
Levels are ALL, GROUPS and SPECIFIC. Not all Item Types have GROUP Levels, and will be filtered accordingly in the pick-list.
Requests where the Level is equal to ALL will not have to select from the Items pick-list. That field will be removed at time of selection.
Requests where the Level is equal to SPECIFIC, the Items pick-list will display all values already in Configuration and Conversion Codes to select from.
Requests where any 'Level', other than ALL type is selected, will be able to free text type a single configuration value in the Items field (See Example Below)
Example: Select Item Type = MARKET CODE and Level is = SPECIFIC. A Market Code of ‘XYZ’ has been noted in messages but is not existing in the ORS configuration. Defaults have been substituted in place of this value. By free typing text ‘XYZ’ and selecting the OK button, a message will be sent to the external system requesting that specific data. A message is returned from the external system containing the Market Group and Market Code information. Which will be  populated to the Market Code Template and the Property level Market Codes grid.

When selecting a request where Level is = SPECIFIC:

It is not recommended to select all displayed items in the list, instead use Level = ‘ALL’ for that purpose.
To request a large number of specific items, it is better to break up the selection into multiple smaller groupings.
Example: Screen shot with Configuration selections displayed.

Buttons

Ok. This key will initiate any Data Request.
