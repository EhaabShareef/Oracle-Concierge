# Block Defaults for OXI HUB

**Topic**: Block
**Category**: General
**Source**: Block\General\Block Defaults for OXI_HUB.md
**Generated**: 2025-10-09T10:55:15.132Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Block

---

## Documentation Content

# Block Defaults for OXI_HUB

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/defaults_blocks_property_for_oxi_hub.htm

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
Block Defaults for OXI_HUB

This default page is the Block default page. The OPERA values can be chosen by selecting the  button seen alongside the text entry field. A list of configured OPERA values for this item displays. The external system values have to be inserted in a free-format style, but need to be valid for the external system to accept the record. Be aware of case sensitivity when filling in values in the external system column for the defaults.

Global Defaults are recognizable as RED text entries. When you are in a property-specific default level the defaults will be standard BLACK text entries.

Global defaults should apply to all properties linked to this interface. It is recommended to set global defaults and validate afterwards whether all defaults apply to all properties, or whether property-specific defaults are needed.
Property Default Block Screen

You can find out if you are in Property mode by checking the toolbar on top of the screen – it should read; Property Defaults for the Interface OXI- OPERA.  Further, Property default values are shown in BLACK text.

Example:  OXI_HUB Blocks defaults.

Recommended default settings:

Block Rate Code. Select a rate code that has all of the configured room types for the property.  Since regular rates can be subject to restrictions that either close the rate and or room types depending on hotel occupancy, we strongly suggest making a ‘OXI Default’ group rate code and insert this value.

This rate code is to be setup with all viable room types and a single rate detail, at $0.00, that will have all room types linked to it. If proper revenue/ADR is a factor set a rate amount instead. Remember to include the PM room type as groups require this before booking reservations.
This rate code should not be subject to restrictions as other rates are.
If CRS allotted groups are setup for rates that are flagged restricted or out of inventory on the hotel side, this default will be used to get the group inserted.
Warnings in OXI will alert hotel users that the allotment was inserted, the rate was not available and the default was taken instead. Thus allowing the hotel to update the group accordingly.
To see any warnings where a default was substituted then OXI offers a warnings 'Report'. Go to Interface Status > Message Status. Select the tab for direction of messages and then set the search filters for Interface Id and Module to narrow the report down. Select the Print button to generate the report for review.
Block Status. OXI_HUB will only show the deductible block status types in this list of values as all received blocks from external systems are automatically considered deductible. This is a crucial element for the creation of a block and has to be set.

Block Owner. This is no longer mandatory but depending on the OPERA function OWNER. If this is flagged, a block owner must be set in order to update the block in OPERA.

Note: ALL is not available in OXI as a selection for the default profile owner or block owner for properties that are not in the same chain as the supervisor. In ASP mode, the default owner is set per property via the General > Default Owner application setting. (This setting is available in ASP mode only.) The Block Owner/Profile Owner LOV has the same selections as the Default Owner LOV for the OPERA property. The default owner is used for all profiles/blocks without an owner code, or for externally created records.  When receiving records from an external system and no default owner is configured in OXI or in OPERA, the records will be created without an owner in OPERA.
Buttons

As described under the Global Reservation Defaults section.

See Also

Default Relationships
Switch_Interface_for_OXI_HUB
Defaults Profiles (Property based)
Defaults Rates (Property based)
Defaults Others Global based
Defaults Reservations (Property based)
Defaults Reservations (Global based)
