# Package Allowance Guests In House (finpkgallow with GEN1.FMX)

**Topic**: Packages
**Category**: General
**Source**: Packages\General\Package Allowance Guests In House (finpkgallow with GEN1.FMX).md
**Generated**: 2025-10-09T10:55:23.693Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Packages

---

## Documentation Content

# Package Allowance Guests In House (finpkgallow with GEN1.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/finpkgallow_help.htm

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
Package Allowance Guests In House (finpkgallow with GEN1.FMX)

The Package Allowance Report displays all guests who have an attached package configured with an allowance. The Allowance and Consumed columns display the cumulative amounts for the reservation's entire stay. The report also displays the membership number and membership type.

Note: Prices and allowances displayed for packages will be the price and allowance from the configuration of the package when it was attached to the reservation. Since the package price and allowance is stored at the reservation level, package prices and allowances can be different from reservation to reservation and from within the Package configuration to the reservation.
Search Criteria
Stay Date

Date. Manually enter or select, using the calendar button, the stay date to run the report for, including past dates. Therefore, the report will return all reservations with a package allowance which have a stay date equal to the one entered in this field. This date is not the date for which the allowance was created. The report output will display the cumulative allowance for that reservation, thus far, and the cumulative consumption of the package allowance.

Note: If a report is needed where a day by day breakdown of allowances needs to be displayed, Effective Package Allowance - TB (effpkgallowance_tb.rep) report will be helpful to use.
Filter

Membership Type. Multi-select LOV to filter by specific membership types. Only the membership types associated with reservations are displayed in the report.

Package. Multi-select LOV to filter by specific packages.

Order By. Alphabetical, Room No.
