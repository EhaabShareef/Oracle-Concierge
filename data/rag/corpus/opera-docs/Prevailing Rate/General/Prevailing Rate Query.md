# Prevailing Rate Query

**Topic**: Prevailing Rate
**Category**: General
**Source**: Prevailing Rate\General\Prevailing Rate Query.md
**Generated**: 2025-10-09T10:55:24.222Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Prevailing Rate

---

## Documentation Content

# Prevailing Rate Query

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/rate_query_prevailing_rate_doracontrol.htm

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
Prevailing Rate Query

A specialized Rate Query Details screen displays if the Rates>Prevailing Rate by LOS application function is set to Y (only available when the ORMS OPO_, OPK_, OPH_ license codes are active.

The Rate Query Details screen displays the prevailing rates for the guest's requested arrival date, plus 3 days prior to and three days following the arrival date. (If there are fewer than three days between the proposed arrival date and the current business date, rates will be shown for something less than three days prior to arrival. For example, if the current business date is 01/01/09 and the proposed arrival date is tomorrow, 01/02/09, rates for only one day prior to the requested arrival date would be shown.)

To access this screen, select the Prevailing Rate check box on the Rate Query (F5) screen.

Note: This screen displays rates only for the Prevailing Rate rate code or rate codes based on the prevailing rate code. For information about how the prevailing rate is determined, see Rates by Day by Room Type by LOS.

For rate codes that are based on the Prevailing Rate rate code, the percentage applied to the base rate is applied to the total LOS stay amount.

Example 1:

LOS1 for the BESTAVAIL rate code is 249.00, a nightly rate of 249.00.

Rate code AAA is based off of the BESTAVAIL rate code at a -10% with a rounding value of Up.

The LOS1 total of 249.00 is taken, minus 10% or 24.90 resulting in 224.10, then rounding up to 225.00 which is showing as the total for LOS1 for the AAA rate.

Example 2:

LOS for the BESTAVAIL rate code is 598.00, a nightly rate of 299.00.

Rate code AAA is based off of the BESTAVAIL rate code at a -10% with a rounding value of Up.

The LOS1 total of 598.00 is taken, minus 10% or 59.80 resulting in 538.20, then rounding up to 539.00 which is showing as the total for LOS2 for the AAA rate.

The rate amount is shown for each room type, with the number of rooms available directly beneath the amount. The queried arrival date is shaded in light gray; the cursor is initially positioned in this column. Days of the week that have a yellow background represent weekend days as configured by the General>Weekend Days application setting.

Use the << and < buttons to move the display back in time by a single day or by a week; use the >> and > buttons to move the display forward in time by a single day or by a week.

See Rate Query (F5) for information on other Rate Query screen features.

See Also

Rate Query
Rates by Day by Room Type by LOS
About ORMS
