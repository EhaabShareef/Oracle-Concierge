# Banqueting Equipment List (REP EQUIPMENT LIST.REP with REP EQUIPMENT LIST.FMX)

**Topic**: Banqueting Equipment
**Category**: General
**Source**: Banqueting Equipment\General\Banqueting Equipment List (REP_EQUIPMENT_LIST.REP with REP_EQUIPMENT_LIST.FMX).md
**Generated**: 2025-10-09T10:55:14.906Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Banqueting Equipment

---

## Documentation Content

# Banqueting Equipment List (REP_EQUIPMENT_LIST.REP with REP_EQUIPMENT_LIST.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/rep_equipment_list_help.htm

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
Banqueting Equipment List (REP_EQUIPMENT_LIST.REP with REP_EQUIPMENT_LIST.FMX)

This report is a great tool especially for the banquet operations staff. It can be used in addition to the Banquet Event Orders as a detailed document for any necessary equipment organization and setup. It can be printed in a daily format, with a page break after each day, or in a continuous weekly format. There is also an option to print more details like the account name, contact name, communication details, plus all relevant notes instead of the 'Plain' format that essentially only prints the equipment requirements themselves.

Note: This report requires that the user be granted the EVENT PRINT permission in the selected property to run the report. Also, the Property LOV in this report is further limited by the properties to which the user has the appropriate access granted.
Selection Criteria

Date Range. Allows the selection of any event date range. To generate the report, either the Date Range or Business Block ID or is required.

Property. Available when the OPS_MHT2 license is active; choose the property for which the report should be printed.

Business Block. It is possible to order the report for one or several specific business blocks. To generate the report, either the Business Block ID or the Date Range is required.

Note: When selecting a Master Block ID in the Business Block filter, OPERA will also include the Sub Block IDs linked to that Master. The report will then print all Events linked to the Master and its Sub Blocks. If a Sub Block ID is selected, only Events linked to that Sub Block will be printed.

Event Status. This allows filtering the report by event status. Generally this would only include production status code. Cancellation status codes should be excluded.

Event Type. Allows filtering the report by event type.

Resp. Dept. Allow the selection of responsible departments. If for example different menu components are prepared in different kitchen sections, and those sections/departments have been correctly assigned to all menu items, it would be possible to produce the report separately for each kitchen section. Or, on a simpler level, it would just indicate if the kitchen, beverage staff or banquet operations staff is responsible to provide certain items on the list.

Resource Item. Allows the selection of one or several specific items as report filter.

Daily/Weekly. When DAILY is selected, the report will do a page break after each day. Weekly will print continuously without page breaks, but still in date order.

Detailed/Plain. If DETAILED is selected, additional information on the account name, contact name and communication details for these are printed underneath the event time and name. If PLAIN is selected, this information is excluded.

Account and Contact information is displayed according to the following profile type hierarchy:

If a Company profile is attached to the business block, the Company profile name displays.
If a Company profile is not attached to the business block but a Travel Agent is attached, the Travel Agent profile name displays.
If neither a Company profile nor a Travel Agent profile is attached to the business block, and a Source profile is attached, the Source profile name displays.
Print External Y/N/B. Select Yes, No or Both.

Yes will print items that have an X in the External (E) column in the Event Resources screen. This includes items configured as External or items configured as 'Critical' that are attached to an event and the quantity requested exceeds the configured 'Quantity'.
No will print items that are not marked as External in the Event Resources screen.
Both will print all items regardless of the external flag.Report Data

The report is sorted in date order and within each date in event time order. Information available on the report is per event, event start and end time, event name and ID, function space, set-up style and number of attendees.

If DETAILED has been selected on the report order form, additional information about account name, contact name, contact on site, block name, and catering owner code, as well as contact communication details are printed for each event also.

For each event then follow the resource details: required quantity, item name, item attribute, price and rate description, indicator if the item is to be externally ordered and the responsible department.

Following each item, item notes will print if any have been attached to the item, followed by event notes after all items have been printed.
