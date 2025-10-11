# TOUR SERIES HANDLING Application Setting

**Topic**: Tour Series
**Category**: Application Settings
**Source**: Tour Series\Application Settings\TOUR SERIES HANDLING Application Setting.md
**Generated**: 2025-10-09T10:55:28.021Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Tour Series

---

## Documentation Content

# TOUR SERIES HANDLING Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/tour_series_handling.htm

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
TOUR SERIES HANDLING Application Setting

Group.  BLOCKS

Type.  Setting

Application.  PMS

                     S&C

                     SFA

                     ORS

Description.  Tour Series should perform as a simple copy or as sub- bookings

Property Determination. When the Block>Tour Series Handling is set to M, changes that are made to a tour series will affect both the master and sub-bookings for the whole tour. If the setting is set to S, then a simple copy is made to the tour series and that will on affect the booking header, details, and room grid for the future dates of the tour. The creation of Tour Series and Custom Tour Series for an SFA booking will always be handled as a Simple Copy.

In SFA, a Tour Series will be always handled as simple copy when the source booking is for the SFA property itself (lead tour series) regardless. When the source booking in SFA is for a local or remote property, the application setting determines how this is accomplished based on the setting M or S.

Activation / Inactivation Rules. 

<none>

Available Values.

S- Simple Copy

M- Master/Sub

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Business Block>Select>Options>Tour Series

 

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

This option is grayed out (unavailable for use) for any business block once a remaining available number of rooms on a given date have been Picked Up.
