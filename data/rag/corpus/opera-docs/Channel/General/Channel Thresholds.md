# Channel Thresholds

**Topic**: Channel
**Category**: General
**Source**: Channel\General\Channel Thresholds.md
**Generated**: 2025-10-09T10:55:16.137Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Channel

---

## Documentation Content

# Channel Thresholds

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/channel_thresholds.htm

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
Channel Thresholds

The Channel Thresholds screen allows you to specify the percentage of inventory that will be sold through the channel. The open and close percentages represent the inventory points that determine when the hotel begins and stops selling your property. To access the Channel Thresholds screen, access it through ORS or OCM and select Configuration>Channel Threshold.
Search Criteria

Channel. Select the channel from the list of values.

Property. Select the property from the list of values.
Channel Thresholds Grid

The Channel Thresholds grid displays the thresholds already setup based on the parameters you entered in the search criteria. Select the Edit button to edit an existing threshold, or select the New button to create a new threshold. Select the Delete button to delete an existing threshold.

Channel. Enter the channel.

Property. Enter the property.

Open Percent. This represents the BOOKING LIMIT being sent to the channel. Here, the property can specify how little or how much they want to sell, should the system fall back to manual submittal. Oracle recommends you enter a value of 100% if you wish for all inventory setup in the channel to be exposed to the channel partner, regardless of whether the connection has been broken or not.

Close Percentage. Enter the percentage of inventory that needs to be sold before sells to the channel are stopped (close availability for channel). Oracle recommends you enter a value of 100%. For example, if a property is set to 100% closed, the property can be sold through the channel until the last room is booked. After the last room is booked, the property is considered closed and selling through the channel is no longer permitted.

Begin Date. Enter the begin date.

End Date. Enter the end date.

Inactive. Select whether the threshold is inactive.

See Also

Configuration Menu Options
