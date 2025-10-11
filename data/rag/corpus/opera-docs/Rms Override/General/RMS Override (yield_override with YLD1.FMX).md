# RMS Override (yield override with YLD1.FMX)

**Topic**: Rms Override
**Category**: General
**Source**: Rms Override\General\RMS Override (yield_override with YLD1.FMX).md
**Generated**: 2025-10-09T10:55:26.400Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Rms Override

---

## Documentation Content

# RMS Override (yield_override with YLD1.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/yield_override_help.htm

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
RMS Override (yield_override with YLD1.FMX)

The RMS Override report tracks the overrides that have occurred in OPERA PMS, such as rate that is not available [closed rate], room type that is not available or override of another type of restriction; using the data from the user activity log. The report can be generated for a start date of up to 30 days prior to the current business date. Users can view one month of data, by entering a data range. The date range is based on the override activity date and not the reservation arrival date.
Selection Criteria
Override Date Range

From Date/To Date. Select a date range that encompasses the span of dates covered by the Override. Future dates (that is, dates greater than today's business date) cannot be included in the date range.
Reservation Types

Individual. Select to include Individual Reservations (there is not a Block Code on the Reservation).

Block. Select to include Block Reservations (there IS a Block Code on the Reservation).
Filter

Sort By. Arrival Date, ID of the person who issued override, Override Action, Override Date, Rate Code, Room Type.
Report Output

These columns appear on the report.

Override Date

Override Time

PMS Conf. No

Arrival Date

Room Type

Nights Rate Code

Rate

Rateable Value

Hurdle Point

Guest Name

ID

Override Action - Shows the override message presented to the user during a Rate or Room Type override.
