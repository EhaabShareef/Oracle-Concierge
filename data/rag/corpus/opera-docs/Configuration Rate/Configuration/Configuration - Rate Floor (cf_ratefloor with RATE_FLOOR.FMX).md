# Configuration - Rate Floor (cf ratefloor with RATE FLOOR.FMX)

**Topic**: Configuration Rate
**Category**: Configuration
**Source**: Configuration Rate\Configuration\Configuration - Rate Floor (cf_ratefloor with RATE_FLOOR.FMX).md
**Generated**: 2025-10-09T10:55:16.838Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Configuration Rate

---

## Documentation Content

# Configuration - Rate Floor (cf_ratefloor with RATE_FLOOR.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/27236.htm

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
Configuration - Rate Floor (cf_ratefloor with RATE_FLOOR.FMX)

The Configuration - Rate Floor report (cf_ratefloor) is available when the Rates>Rate Floor application parameter is set to Y. This report displays rate details for rate codes that are configured for less than the rate floor amount.

Note: OPERA does not currently allow the configuration of rate amounts that are below the configured rate floor amount. This report, however, may be useful at sites that implemented Rate Floor functionality prior to V5.0.02.03 when this restriction was first implemented.
Selection Criteria

Before running the report, the user is prompted to enter a From Date and a To Date that define the range of dates for which the report will be run. All dates within this date range will be filtered for rate floor/rate amount discrepancies. The default From Date is the current business date. The default To Date is 90 days from the current date. You can change these dates; however, the date range cannot exceed 90 days.
Report Output

The report shows information for each rate code that has a rate amount that is below the rate floor for that rate code any time during the report period.

Rate Code. Rate code that has a rate amount that is lower than the rate floor for that rate code.

Rate Floor. Amount of the rate floor for the rate code.

Date. Date or range of dates  for which the rate amount is less than the rate floor. Where rate details set rate amounts for a range of dates, a  From and To date are shown. For Daily Rates, the separate rate amount configured for each individual date is shown.

Room Type. Room type to which the rate amount applies.

Amount1, Amount2, etc. Rate amounts can be configured for a rate code in the rate details (e.g., for 1 adult, 2 adults, etc.). Each rate amount that is lower than the rate floor is listed separately.
