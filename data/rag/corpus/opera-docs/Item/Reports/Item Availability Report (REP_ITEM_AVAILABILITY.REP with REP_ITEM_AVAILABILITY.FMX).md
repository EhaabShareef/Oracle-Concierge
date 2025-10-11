# Item Availability Report (REP ITEM AVAILABILITY.REP with REP ITEM AVAILABILITY.FMX)

**Topic**: Item
**Category**: Reports
**Source**: Item\Reports\Item Availability Report (REP_ITEM_AVAILABILITY.REP with REP_ITEM_AVAILABILITY.FMX).md
**Generated**: 2025-10-09T10:55:21.043Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Item

---

## Documentation Content

# Item Availability Report (REP_ITEM_AVAILABILITY.REP with REP_ITEM_AVAILABILITY.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/rep_item_availability_help.htm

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
Item Availability Report (REP_ITEM_AVAILABILITY.REP with REP_ITEM_AVAILABILITY.FMX)

This report is useful for catering equipment planning and ordering. It will give a detailed list of all equipment that is booked on a daily basis with number of items in inventory, items booked and items still available. External items are marked as such and can be ordered well in advance looking at this report.

Note: This report requires that the user be granted the EVENT PRINT permission in the selected property to run the report. Also, the Property LOV in this report is further limited by the properties to which the user has the appropriate access granted.
Selection Criteria

Property. Available when OPS_MHT2 license is active. Choose the property for which the report should be printed.

Date Range. Selection an event date for which the report should be printed.

Event Status. Select from the multi-select LOV the event statuses you want displayed in the report.

Resp. Dept. Select responsible departments for which to order the report.

Daily/Weekly. If Daily is selected a page break will occur after each date. Weekly will print the report still in date order but continuously with page break.

External only ?. Will print only for externally ordered items if this check box is selected.
Report Data

The report is sorted in date order as first sort. Within each date, a list of booked items will print in alphabetic order by item name and time booked. If an item has been booked for different time slots on the same day, it will print as many times as it has been booked.

The time booked, account name, resort name, business block id, event status, event name and function space name will all print for each item. For external items, the assigned vendor name will print if it has been defined.

Account information is displayed according to the following profile type hierarchy:

If a Company profile is attached to the business block, the Company profile name displays.
If a Company profile is not attached to the business block but a Travel Agent is attached, the Travel Agent profile name displays.
If neither a Company profile nor a Travel Agent profile is attached to the business block, and a Source profile is attached, the Source profile name displays.
The Inventory field is pulled from the configuration for that item. Numbers will be populated in the Internal and External fields only for Events that are in an inquiry, non-deduct or deduct from inventory status. The Total field will be populated with the internal + external quantities booked.

Only internal items are taken off the number of items in inventory. When the value in the Internal field is No, that is an indication that the item has not been configured with a quantity.

This report will also print items from events in a return to inventory status.

Note: When Custom Items are included in this report 'Custom' will print in the Available field.
