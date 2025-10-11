# Restrictions Detail (raterest with RES14.FMX)

**Topic**: Restrictions Detail
**Category**: General
**Source**: Restrictions Detail\General\Restrictions Detail (raterest with RES14.FMX).md
**Generated**: 2025-10-09T10:55:26.212Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Restrictions Detail

---

## Documentation Content

# Restrictions Detail (raterest with RES14.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/raterest_help.htm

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
Restrictions Detail (raterest with RES14.FMX)

The report can also be run for up to 90 days prior to the current business date, to display the restrictions that were in place on a given date. When the OPR<version number>ORS license code is active, and channel restrictions have been set up, the channel restrictions can also be viewed on this report.

The report output will match the Rate Availability screen.  The Rate Availability screen is only available when the Setup>Application Settings>Rate Group>Advanced Rate Restriction Function is set to Y (in both PMS and ORS).

The Rate Availability screen can be accessed in PMS by selecting F5>Rate Availability, or it can be accessed in either PMS or ORS by selecting Setup>System Configuration>Rate Management>Rate Availability.

The report will only display those dates that fall within the date range that have an actual restriction in place. For example, if the report was run From March 1, 2004 – March 31, 2004 and there were only restrictions set for March 18 – March 22, the report will only display a row for the dates of March 18, 19, 20, 21, and 22.
Selection Criteria

Property. A list of all Properties that the user has permission to run reports. The filter will only be displayed if the logged in properties OPP_MHOT Opera Property Management Multi-Property Base add-on license code is active or if in ORS.
Restriction Date Range

Restriction Date Range. Enter a From and To Date. The From Date can be up to 90 dates prior to the current business date to any date in the future. For example, if the current date is March 21, 2004, the From Date that can be entered could be from December 22, 2003 to infinity.
Filter

Room Class. When the Room Class option button is selected, select a specific or more than one Room Class from the Room Class multi-select LOV field to include in the results of the report. This is only available when the General>Room Class application function is set to Y.

Room Type. Select a specific or more than one Room Type from the Room Type multi-select LOV field to include in the results of the report.

Rate Category. Select a specific or more than one Rate Category from the Rate Category multi-select LOV field to include in the results of the report.

Rate Code. Select a specific or more than one Rate Code from the Rate Code multi-select LOV field to include in the results of the report.

Restriction Type. A list is provided to allow filtering on certain Restriction Types. The options are Closed, Closed for Arrival, Closed for

Departure, Minimum Stay Through, Maximum Stay Through, Minimum Length of Stay, Maximum Length of Stay, Minimum Advance Booking, Maximum Advance Booking and Length of Stay Not Available.

Sort Order. Property, Date, Restriction Type.
