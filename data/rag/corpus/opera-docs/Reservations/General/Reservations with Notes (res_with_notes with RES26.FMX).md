# Reservations with Notes (res with notes with RES26.FMX)

**Topic**: Reservations
**Category**: General
**Source**: Reservations\General\Reservations with Notes (res_with_notes with RES26.FMX).md
**Generated**: 2025-10-09T10:55:25.859Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Reservations

---

## Documentation Content

# Reservations with Notes (res_with_notes with RES26.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/res_with_notes_help.htm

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
Reservations with Notes (res_with_notes with RES26.FMX)

The Reservations with Notes report displays all notes attached to the Reservation and Primary Profile which can be filtered by note type, include internal notes, and exclude notes older than a selected date. Reservations are selected by Arrival date range.
Selection Criteria
Arrival Date Range

From Date. Select or enter the beginning Arrival Date for the date range. This can include a past date, the current business date, or a future date. The default is the current business date.

To Date. Select or enter the ending Arrival Date for the date range. This can include a past date, the current business date, or a future date. The default is the current business date.
Filter

Market Code. Select one or multiple Market Codes from the LOV to filter the report. The default for Market Code is ALL.

Reservation Status. Select one or multiple Reservation Status types from the LOV to filter the report. The default for Reservation Status is ALL.
Display

Notes. When checked, all notes attached to the Reservation and Primary Profile will be displayed on the report.  The user can select from a Multi Select LOV, specific Note or Comment types they would like included on the report.

Include Internal Notes. When the Notes check box is selected, an additional check box is also displayed that allows the option of including those Notes that are marked as “internal”.  If this check box is NOT selected, the Filter information on the report output does not display that “internal” notes are not included.

Exclude Notes Older Than. When checked, a date field is also displayed that allows the option to enter or select a date for notes that can be excluded. For example, the date 06-01-10 will exclude all notes with a creation or revision date prior to 06-01-10 from displaying on the report.

Sort Order. Alphabetical, Arrival Date, Market Code, or Room No. (default).
Report Output

The notes with each reservation are sorted by note type and within each note type chronologically in descending order, i.e. notes that were created last are listed first.
