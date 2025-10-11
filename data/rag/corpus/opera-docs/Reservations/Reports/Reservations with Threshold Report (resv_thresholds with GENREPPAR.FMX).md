# Reservations with Threshold Report (resv thresholds with GENREPPAR.FMX)

**Topic**: Reservations
**Category**: Reports
**Source**: Reservations\Reports\Reservations with Threshold Report (resv_thresholds with GENREPPAR.FMX).md
**Generated**: 2025-10-09T10:55:26.034Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Reservations

---

## Documentation Content

# Reservations with Threshold Report (resv_thresholds with GENREPPAR.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/res_with_thresholds_report.htm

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
Reservations with Threshold Report (resv_thresholds with GENREPPAR.FMX)

The Reservations with Threshold report displays a list of in-house reservations that have Threshold rules attached.

Requirements

CASHIERING > Functions > TRANSACTION DIVERSIONS must be set to Y.

CASHIERING > Parameters > TRANSACTION THRESHOLD must be set to Y.

Select Miscellaneous > Reports > Reservations with Threshold to display the Reservations with Threshold parameters screen. From this screen, you can choose to preview the report, print the report or save the report as a PDF file.
Report Data

This report will be grouped by reservation/room number and all the associated threshold rules will be listed for each reservation/room number. All the Per Stay rules for each reservation are displayed followed by all the Per Day rules.

For Per Day rules, one parent record is displayed. The parent record displays the complete date range, the attributes and the Required and Allowed values. The Posted and Diverted values are not displayed. The parent record is followed by a child record for each date within the date range. Each child record will display the date range of one day and the Posted and Diverted values for that date.

Note: The Reservations with Threshold report will not include Pseudo Room reservations as Pesudo room reservations cannot have a Threshold rule associated with it.

The following details are included in the report:

Room Number

Guest Name (Last, First)

From Date

To Date

Threshold Rule Code

Attributes (Property / Count / Stay)

Required

Allowed

Posted

Diverted

Comment
