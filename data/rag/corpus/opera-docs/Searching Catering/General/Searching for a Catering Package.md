# Searching for a Catering Package

**Topic**: Searching Catering
**Category**: General
**Source**: Searching Catering\General\Searching for a Catering Package.md
**Generated**: 2025-10-09T10:55:27.061Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Searching Catering

---

## Documentation Content

# Searching for a Catering Package

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/searching_for_a_catering_package.htm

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
Searching for a Catering Package

To access the Select Catering Package screen, select the Packages button from the Events screen.

Multiple factors determine if a catering package is available to be sold for a specific booking, depending on the catering package configuration. Booking dates and other details are defaulted into the package search screen when looking for a package to book for the appropriate Business Block.
Search Criteria

Property. If the multi-property version is installed, select the property.

Pkg. Code. Use the pick box to select from a list of all configured Package Codes.

Attendees. To. Search for packages that are valid for the number of attendees entered here. The number of attendees from the Business Block will be defaulted into the attendee field.

Duration. Number of days for which the package should be applicable. The Business Block duration will be filled into the field by default.

Mkt. Code. The market code to which the package price record must be applicable. Package prices can be configured for specific market segments. By default, the Business Block market segment will be filled into the search field.

Booking Type. The booking type to which the package price record must be applicable. Packages can be configured for specific booking types if necessary. By default, the Business Block market segment will be filled into the search field.

Book From. To. Search for packages that are valid for bookings for the date range entered here. By default, the Business Block arrival and departure dates are transferred into these fields.

Sell Date. Defaults to the current system date. Check for package codes that have been configured as being available for sale on the selected date.

Price Code. Search for all packages that have the selected price code attached to them.

Incl. Web Bookable. Available when the S&C/OWS license code WCS_<version number> Webservices Sales & Catering or WCC_<version number> Webservices Conference Center is active, select the check box to include Web Bookable Catering Packages in the search results.

Note: Based on the value defined for the OWS>Default Web Bookable In Package Select application parameter, if the parameter value is set to Y, then this check box will be selected by default. If the parameter value is set to N, then the check box will not be selected by default.
Package Search Grid

X. An X in this column indicated the package has been selected.

Pkg. Code. Configured package code.

Package Name. Full name of the package

Days. Number of days this package is configured for.

Price Code. The price code attached to the package. One package code can have multiple price records attached, making it available at different times, for different market segments or booking types at different prices. If more than one price code is applicable for the package within the specified search criteria, the package code will appear twice or more times in the grid, once for each applicable price code.

Price Description. Full description of the price code.

Price. Amount to be charged for this package per person.
Buttons

View Pkg. Allows view only access to the package configuration template. All package elements can be seen from here.

See Also

Using Catering Packages
Adding and Editing Catering Packages
