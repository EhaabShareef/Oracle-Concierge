# Synchronize Catering Forecast Revenue

**Topic**: Synchronize
**Category**: General
**Source**: Synchronize\General\Synchronize Catering Forecast Revenue.md
**Generated**: 2025-10-09T10:55:27.775Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Synchronize

---

## Documentation Content

# Synchronize Catering Forecast Revenue

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/synchronize_catering_forecast_revenue.htm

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
Synchronize Catering Forecast Revenue

Use the Synchronize Utilities > Synchronize Catering Forecast Revenue to update forecasted revenues on existing events with the updated forecasted numbers that have already been configured for event types. The following are specific rules to be aware of when running this Utility:

The Utility will not update Catering Package Events.
The Utility will not update revenue types with expected revenue unless the Use Forecast Revenue Only flag is checked on the event details tab.
If the new forecast revenue for an event type does not contain forecast figures for a specific revenue type, the forecast figures will be blanked out in any updated event with that revenue type.
If the new forecast revenue for an event type contains forecast figures for revenue types that do not exist on the existing events, these forecast elements will be added to the updated event.
For existing forecast records, the figures will be updated with the new figures that have been set for the appropriate date range per event type and revenue type.
To run the Catering Forecast Revenue Synchronization utility, provide the following information and select the OK button.

Property. When the OPP_MHOT OPERA Property Management Multi-Property Base add-on license code is active, use the down arrow to select a property from the list of values.

From. Manually enter the first event start date for the utility to consider or click the Calendar button to select the date from a calendar.

To. Manually enter the last event start date for the utility to consider or click the Calendar button to select the date from a calendar.

Event Type. Use the down arrow to select event types to synchronize the event forecast records.

Update Adjusted Forecast Records. Select this option to also update forecast records that have been manually adjusted. When not selected, revenue types that have been manually updated will not be updated with this utility.

When this Utility is run, an entry will be written into the User Activity Log in the Configuration activity group.
