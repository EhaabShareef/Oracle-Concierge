# Wash Codes

**Topic**: Wash Codes
**Category**: General
**Source**: Wash Codes\General\Wash Codes.md
**Generated**: 2025-10-09T10:55:28.993Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Wash Codes

---

## Documentation Content

# Wash Codes

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/wash_codes.htm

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
Wash Codes

Occasionally it is necessary to wash the number of rooms for a business block by using either a percentage of the blocked rooms or a specific number of rooms or room types. Wash codes allow the user to define a schedule (Wash Schedule option form the Block Options menu; see Block Wash Schedule for details) that can be attached to a business block prior to a block's cutoff date to automate this process.

Select Configuration>Reservations>Business Blocks>Wash Codes to open the Wash Code Configuration screen. This configuration option is only visible when the application parameter Blocks>Wash Schedule is active and the Reservations>Wash Codes permission is granted.
Search Criteria

Property. Available in multi-property environments. Select the down arrow to choose the property where the wash codes are to be configured.
Grid Fields

Wash Code. Name for the wash code.

Description. Description for the wash code. This description is visible from the Apply Wash Code screen.
Adding or Editing Wash Codes

To add a new or edit an existing wash code, Select the New or Edit buttons from the Wash Code Configuration screen. The Wash Code - New/Edit screen displays.

Wash Code. Enter the name of the wash code.

Description. Enter a brief description of the wash code.

Days prior to arrival. Enter the number of days prior to the arrival date that the wash is to be performed.
Wash

Note: Only one wash code (either By Value or By Percentage) can be configured for each day prior to arrival, per property.

Wash by # of Rooms. Select this option button to enter a numeric value for the number of rooms to be washed. The following fields appear, depending on the application parameters as noted.

Rooms. Available when the Blocks>Occupancy Split per Room Type application parameter is set to N. Enter the number of rooms to wash.
Occupancy 1 - Occupancy 4. Available when the Blocks>Occupancy Split per Room Type application parameter is set to Y. Enter the number of rooms to wash by each occupancy.
Sell. Available when the Blocks>Sell Limit application parameter is set to Y. Specify a sell limit to be associated with the wash code. The sell limit defines the number of rooms per room type that can be borrowed from house availability once the total rooms within the block have been picked up.
Wash by %. Select this option button to enter a percentage of remaining rooms to be washed. A field becomes available to enter the percentage.
Grid Fields

The following fields appear, depending on the application parameters as noted.

Day. Number of days prior to arrival.

%. For Wash by % wash codes, the percentage of remaining rooms to be washed.

Rooms. Available when the Blocks>Occupancy Split per Room Type application parameter is set to N. For Wash by # of Rooms wash codes, the number of rooms to wash

Occ 1- Occ. 4. Available when the Blocks>Occupancy Split per Room Type application parameter is set to Y. For Wash by # of Rooms wash codes, the number of rooms to wash per occupancy.

Sell. Available when the Blocks>Sell Limit application parameter is set to Y. Sell limit associated with the wash code.

See Also

Block Wash Schedule
