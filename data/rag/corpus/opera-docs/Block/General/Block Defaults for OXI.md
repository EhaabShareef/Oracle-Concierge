# Block Defaults for OXI

**Topic**: Block
**Category**: General
**Source**: Block\General\Block Defaults for OXI.md
**Generated**: 2025-10-09T10:55:15.130Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Block

---

## Documentation Content

# Block Defaults for OXI

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/defaults_blocks_for_oxi.htm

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
Block Defaults for OXI

This default page is the block default page. The OPERA values can be chosen by selecting the  button seen alongside the text entry field. A list of configured and valid OPERA values for this item displays. The external system values have to be inserted in a free-format style, but need to be valid for the external system to accept the record. Be aware of case sensitivity.

Example: Setup for a block default page.

Recommended Default Settings

Block Rate Code Select a rate code that has all of the configured room types for the property.  Since rates can be subject to restrictions that either close the rate and or room types depending on hotel occupancy, we strongly suggest making a ‘OXI Default’ group rate code and insert this value.

This rate code is to be setup with all viable room types and a single rate detail, at $0.00, that will have all room types linked to it. If proper revenue/ADR is a factor set a rate amount instead. Remember to include the PM room type as groups require this before booking reservations.
This rate code should not be subject to restrictions as other rates are.
If CRS allotted groups are setup for rates that are flagged restricted or out of inventory on the hotel side, this default will be used to get the group inserted.
Warnings in OXI will alert hotel users that the allotment was inserted, the rate was not available and the default was taken instead. Thus allowing the hotel to update the group accordingly.
To see any warnings where a default was substituted then OXI offers a warnings 'Report'. Go to Interface Status > Message Status. Select the tab for direction of messages and then set the search filters for Interface Id and Module to narrow the report down. Select the PRINT button to generate the report for review.
Block Status. OXI will only show the deductible block status types in this list of values as all received blocks from external systems are automatically considered deductible. This is a crucial element for the creation of a block and has to be set.

Block Owner. This is no longer mandatory but depending on the OPERA function General > Owner. If this is flagged, a block owner must be set in order to update the block in OPERA.

Note: ALL is not available in OXI as a selection for the default profile owner or block owner for properties that are not in the same chain as the supervisor. In ASP mode, the default owner is set per property via the General > Default Owner application setting. (This setting is available in ASP mode only.) The Block Owner/Profile Owner LOV has the same selections as the Default Owner LOV for the OPERA property. The default owner is used for all profiles/blocks without an owner code, or for externally created records.  When receiving records from an external system and no default owner is configured in OXI or in OPERA, the records will be created without an owner in OPERA.

Destination Code. When processing a Canceled, Lost or Turndown message the destination code can be matched to the code used as the default in the OXI Block Defaults tab.  If no match is found then the OXI default, if defined, can be applied.

If a Block Destination Code conversion is active, then OXI will try to convert to the received value:
If a conversion record found, the converted value is used to match against OPERA values.
If a conversion record not found, the value as received from the message to match against OPERA values.
If the Destination Code sent in the message matches with an OPERA Destination Code, the matched value is applied.
If the Destination Code sent in the message does NOT match with an OPERA Destination Code, then OXI will check for a default:
If a default Destination Code is defined, the default value is applied.
If a default Destination Code is not defined, the field is left blank. Buttons

Validate. Functionality button to validate against OXI defaults that may be dependent on OPERA PMS settings. You will be prompted by OXI to set or remove defaults based on those OPERA PMS settings. (See topic Default Relationships for full description of functionality.)

See Also

Defaults Relationships
Switch_Interface_for_OXI
Defaults Others
Defaults Profiles
Defaults Rates
Defaults Reservations
