# Understanding the Channel Distribution Screen

**Topic**: Channel
**Category**: UI Reference
**Source**: Channel\UI Reference\Understanding the Channel Distribution Screen.md
**Generated**: 2025-10-09T10:55:16.157Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Channel

---

## Documentation Content

# Understanding the Channel Distribution Screen

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/understanding_the_channel_distribution_screen.htm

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
Understanding the Channel Distribution Screen

The Channel Distribution screen opens when the Chnl. Dist. (Channel Distribution) button is selected from the Rate Header or Rates screen. Use the Channel Distribution screen to publish a rate that is highlighted on the Rate Header screen to all channels that have been configured in the rate code template.
Prerequisites

To have access to the Channel Distribution screen, the following requirements must be met:

Property must have active OPW_500 OWS, OPG_500 GDS, and OPA_500 ADS licenses
Channel Allowed check box on the Rate Header screen must be selected
Users must have the OCM > CHANNEL RATE MANAGEMENT permission granted
Users must have the OCM > CHANNEL MANAGEMENT DISTRIBUTE permission granted in order to distribute channel rate rooms
Rate highlighted on the Rate Header screen must be set up in the RATE CODE TEMPLATE
At least one rate detail must be set up for the rate highlighted in the Rate Header
Note: The Channel Distribution button will be disabled on the Rate Header screen when a new rate code is being created.
Standard

Select this option button to distribute the ORS rate code to the Channels associated on the rate code template.

Channel. Select the channels to distribute the rate to. When selecting the Standard option button, the list of channels displayed is for those channels for which a channel rate has been defined for the ORS rate code. When selecting the Advanced option button, the list of channels is a single selection for any channel configured in OPERA.

Distribute channel rate management. Select this check box to distribute the channel converted rate code.
Advanced

Select this option button to select a mapping of the ORS rate code to a different Channel rate than associated on the rate code template. The Channel Rate Codes field appears.

Channel. Select the down arrow and choose a channel for your rate distribution from the list of values.

Channel Rate Codes. Select the down arrow and choose rate codes from the list of values. These are the additional rate codes you want to distribute to the channel.

Distribute channel rate management. Select this check box to distribute the channel converted rate code. When the Distribute channel rate management check box is selected, the following additional check boxes become available:

Distribute channel rate rooms. Select this check box to distribute the channel converted room types.

Restriction Update. Select this check box if restrictions will be sent to an ADS, GDS, or ODS partner, such as Expedia, via the AVH messaging functionality. If the Restriction Update check box was selected on the rate header, this will default to the Channel Distribution screen.

Rate Update. Select this check box if this rate should be sent to an ADS, GDS, or ODS partner, such as Expedia. If the Rate Update check box was selected on the rate header, this will default to the Channel Distribution screen.

Regional Availability. Select this check box if this rate will participate in Regional Availability processing. If the Regional Availability check box was selected on the rate header, this will default to the Channel Distribution screen.

Rate Order. Enter the order the rate code will display in a list of seamless availability returns. Enter 1 to have this rate code returned first.  You can use the same number multiple times to indicate that a group of rates should be returned within the same sequence. The rate will be auto arranged based on the number that is entered here. When an existing rate’s order is changed to the next higher or lower value, the rate order that directly precedes or follows will automatically adjust. For example, if the order is arranged as 1, 2, 3, 4, 5 and 5 is changed to 6, the new order will be 1, 2, 3, 4, 6 with position 5 open for assigning to a rate.

See Also

Understanding the Rates Screen
Rate Header
