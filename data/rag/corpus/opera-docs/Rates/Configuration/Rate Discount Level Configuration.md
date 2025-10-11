# Rate Discount Level Configuration

**Topic**: Rates
**Category**: Configuration
**Source**: Rates\Configuration\Rate Discount Level Configuration.md
**Generated**: 2025-10-09T10:55:25.236Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Rates

---

## Documentation Content

# Rate Discount Level Configuration

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/rate_discount_level_configuration.htm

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
Rate Discount Level Configuration

As part of a contract negotiation process, you can set rate discount percentages that apply to various production volume levels. For each contract, the number of room nights required to qualify for a given discount level is set both centrally for all properties in a chain and locally for each property. The Contracts>Rate Discount Levels application parameter must be set to Y to enable the Rate Discount Levels option from System Configuration>Rate Management>Rate Classifications.

When logged in centrally, you can set up discount levels that can then be copied to all or selected properties System Configuration>Rate Management>Rate Classifications>Rate Discount Levels. FIT Contract rates can be customized for the individual properties to which the contact is assigned.
Rate Discount Levels Screen

Central. Select the option button to set the discount levels centrally.

Property. Select the option button to set the discount levels for a specific property.

Room/Revenue. When using the FIT contract module in rate discount mode, it is possible to base the discount calculations on amount of total projected revenue rather than on projected number of room nights. To switch the default from room nights to revenue, use the application setting Contracts>Rate Discount Type. Discount levels can then be configured based on either room nights or revenue.
Grid

When the Central option button is selected along with the Room option button, the Grid displays the following:

X. An X in the X column indicates the discount level has been selected for editing.
Discount Level. Displays all of the discount levels that exist centrally for a complete chain of property's.
Discount %. Percentage value that has been set for the discount level.
Chain Wide Room Production. Number of room nights, total for an entire chain, required to qualify for the discount.
When the Central option button is selected along with the Revenue option button, the Grid displays the following:

Discount Level. Displays all of the discount level records that exist for the property.
Discount %. Percentage value that has been set for the discount level.
Chain Wide Rev Production. Amount of room revenue, total for an entire chain, required to qualify for the discount.
When the Property option button is selected along with the Room option button, the Grid displays the following:

Discount Level. Displays all of the discount level records that exist for the property.
Discount %. Percentage value that has been set for the discount level.
Cent. R/N Prod. Number of room nights, total for an entire chain, required to qualify for the discount.
Property. Displays the name of the property the discount level has been copied to.
Local R/N Prod. Number of room nights, total for the property, required to qualify for the discount and is updated by the property itself. This field can be edited by simply typing the production number in the field.
When the Property option button is selected along with the Revenue option button, the Grid displays the following:

Discount Level. Displays all of the discount level records that exist for the property.
Discount %. Percentage value that has been set for the discount level.
Cent. Rev Prod. Amount of room revenue, total for an entire chain, required to qualify for the discount.
Property. Displays the name of the property the discount level has been copied to.
Local Rev Prod. Number of room nights, total for the property, required to qualify for the discount and is updated by the property itself. This field can be edited by simply typing the production number in the field.Adding or Editing a Rate Discount Level

Discount levels can only be created or edited when the Central option button is selected.

Discount Level No. Enter the level number.

Description. Enter a description for the level number.

Discount %. Type the percentage amount the guest will receive off of their rate when the production number of room nights is accomplished.

Chain Wide R/N Prod. Enter the production number of nights that has to be reached to qualify for the rate discount.

Chain Wide Rev. Prod. Enter the production amount of room revenue that has to be reached to qualify for the rate discount.

See Also

Rate Contract Info Tab
