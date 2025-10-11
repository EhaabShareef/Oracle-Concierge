# Profile Discounts

**Topic**: Profiles
**Category**: General
**Source**: Profiles\General\Profile Discounts.md
**Generated**: 2025-10-09T10:55:24.453Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Profiles

---

## Documentation Content

# Profile Discounts

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/profile_discounts.htm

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
Profile Discounts

Prerequisites

The profile discounts feature only applies to profile types that have a negotiated rate configured.

Application Settings

The following application settings must be enabled for the profile discounts feature to be available:

Profiles > Parameter > PROFILE DISCOUNTS must be set to Y. This parameter must be set to Y for the DEFAULT PROFILE DISCOUNT REASON and PROFILE DISCOUNTS PRIORITY application settings to be available.
Profiles > Settings > DEFAULT PROFILE DISCOUNT REASON application setting must be set to a default discount reason.
Profiles > Settings > PROFILE DISCOUNTS PRIORITY application setting must be set to a profile priority. The following values can be selected: Profile Type (COMPANY, TRAVEL, INDIVIDUAL, GROUP, CONTACT) and Lowest.
Note: When Profile Type is selected and more than one profile type is eligible for a discount on the reservation (i.e., Individual has one discount, Travel Agent has another), the hierarchy of profile preference for the discount is as follows:

1.  Company
2.	Travel Agent
3.	Individual
4.	Group
5.	Contact

When Lowest is selected, the profile with the lowest (that is, smallest) discount attached to the reservation has its discount populated on the Reservation screen.

Permissions

To allow users to override an automated discount, the following permission can be granted:

Profiles > Manage Profile Discount on Reservation
Note: The Profiles > Parameter > PROFILE DISCOUNTS application parameter must be set to Y for this permission to be available.

When profile types are attached to a reservation, the Profile Discounts screen can be used to attach a discount to a negotiated rate code for the profile. This discount associated with the profile type's negotiated rate can be used to reflect a contracted discount for the profile. In addition, Negotiated rates that are linked to different Travel Agent or Company profile types can have different discounts attached to them through the Profile Discounts screen.

Moreover, when a reservation for any of the profile types with negotiated rates is sent from TARS to OXI, OPERA matches the appropriate discount based on the configurations made to the profile on the Profile Discounts screen.

Note: When a profile with a linked discount is manually added to a reservation, OPERA prompts the user and offer to add the discount by default. Likewise, when a profile with a linked discount is removed from a reservation, replaced with a profile without a discount, OPERA prompts the user and removes the discount.

The Profile Discounts screen can be accessed the following ways:

Profiles > Search > Edit > Options > Neg. Rates > Discount
Setup > Configuration > Rate Management > Rate Classifications > Rate Codes > Edit > Negotiated > Edit > Discount Search Criteria

Property. Select the down arrow and choose a property to filter results by a specific property.

Rate Code. Select the down arrow and choose a rate code to filter results by a specific rate code.

Discount Code. Select the down arrow and choose a discount code to filter results by a specific discount.

Show Inactive. Select to filter search results to only display inactive rates.
Results Grid

Rate Code. The rate code for the discount.

Seq. The sequence or order in which the discount is listed in the results grid.

Discount Code. The discount code.

Description. A description of the discount.

Start Date. The start date of the rate discount.

End Date. The end date of the rate discount.
Adding and Editing a Profile Discount

Select the New button to open the Profile Discounts - New screen and add a new discount for the profile or select the Edit button to open the Profile Discounts - Edit screen and edit an existing discount.

Rate Code. Select the down arrow and choose a rate code for which the discount applies. This field cannot be edited once the discount is saved.

Discount Code. Enter a code for the profile discount. This field cannot be edited once the discount is saved.

Discount. Enter the discount percentage.

Amount. Enter the discount amount.

See Also

Profile Negotiated Rates
