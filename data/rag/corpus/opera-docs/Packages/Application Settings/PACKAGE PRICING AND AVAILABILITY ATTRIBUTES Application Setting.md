# PACKAGE PRICING AND AVAILABILITY ATTRIBUTES Application Setting

**Topic**: Packages
**Category**: Application Settings
**Source**: Packages\Application Settings\PACKAGE PRICING AND AVAILABILITY ATTRIBUTES Application Setting.md
**Generated**: 2025-10-09T10:55:23.681Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Packages

---

## Documentation Content

# PACKAGE PRICING AND AVAILABILITY ATTRIBUTES Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/package_pricing_and_availability_attributes_param.htm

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
PACKAGE PRICING AND AVAILABILITY ATTRIBUTES Application Setting

Group.  RATES

Type.  Parameter

Application.

PMS

ORS

S&C

Description. Ability to specify Min / Max of Nights, Persons for each date range on Package details.

Internal Name. PACKAGE_PRICING_AND_AVAILABILITY_ATTRIBUTES

Property Determination. By activating this parameter, the property will be able to add additional attributes to package pricing, so that the price and allowance allocation can be controlled based on the minimum and maximum nights/persons attached to the reservation.

Activation / Inactivation Rules. 

<none>

Available Values.

Y-Yes

N-No

Note: If this parameter is set to N, the functionality simply identifies the appropriate Price and Allowance based only on the date range compared to stay dates. With this parameter set to Y, additional reservation related variables i.e.; Nights/ Persons (Adults + Children) are used to determine appropriate Price and Allowance.

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Configuration>Rate Management>Packages>Codes>Package Header Tab

Configuration>Rate Management>Packages>Codes>Package Detail Tab

Reports & Report Forms.

Configuration - Package Codes (cf_packagecodes)

Permissions.

<none>

Notes.

Header Tab

Based on the Sell Date Range defined controls if the package can be attached to a reservation based on the current business date.

Details Tab

Based on the Stay Dates and Nights and Persons i.e.; Adults + Children associated with a reservation, OPERA will first identify the relevant package details record and appropriate Price and Allowance (if any).

Once the Price and Allowance amount is identified, then the package quantity will be determined by the Calculation Rule on the Package header.
