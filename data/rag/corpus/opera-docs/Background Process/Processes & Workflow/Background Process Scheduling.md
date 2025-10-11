# Background Process Scheduling

**Topic**: Background Process
**Category**: Processes & Workflow
**Source**: Background Process\Processes & Workflow\Background Process Scheduling.md
**Generated**: 2025-10-09T10:55:14.798Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Background Process

---

## Documentation Content

# Background Process Scheduling

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/process_scheduling.htm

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
Background Process Scheduling

With OPERA PMS, the end of day sequence takes care of running most "background processes" — programs that handle routine activities on a regular basis such as updating production statistics, changing Due-In reservations that have not checked in to No Shows, canceling waitlisted reservations, and so on. (See End of Day Sequence Setup for details.) When Sales & Catering is integrated with PMS, the end-of-day sequence can also include background processes related to S&C as well.

However, when OPERA Sales & Catering is installed "stand-alone" (that is, when S&C is not integrated with OPERA PMS), you can use the Process Scheduling feature to manage S&C background processes that you want to run automatically, on a set schedule. In addition, even when S&C is integrated with PMS, you can use background processing scheduling rather end-of-day processing to run special S&C procedures that need to be executed more frequently than once a day during night-audit.

Select Configuration > Database > Process Scheduling to set up Sales and Catering background processes.
Process Scheduling Screen

Job Name. S&C procedure name.

Next Run. Date and time when the process will run. Select the Refresh Data button to update this field.

Frequency. How often the process is scheduled to run. Process frequency is usually set by application settings.
Starting and Stopping Processes

To schedule a process to run, select the Start button to display the S&C Procedures multi-select list. Place an X next to the procedures you want to schedule for background processing. The procedures available from this screen have been installed as system inserted data (SID).

Select the OK button to insert the procedures into the Process Scheduling screen.

Note: When adding background processes, keep in mind their potential impact on system performance.

To remove a procedure from the schedule, highlight your choice on the Process Scheduling screen and select the Stop button.
Available Processes

Background processes that can be run from this utility are:

S&C Only:

Turning Bookings Into Actuals (ACTUALS) - Turn all Business Blocks that have arrived today to Actual status. See Mandatory Procedures for further details.
Bookings Cutoff (CUTOFF) - Searches for all allotments whose cutoff date matches the previous business date. See Mandatory Procedures for further details.
Activity Generation Through Activity Frequency (GENERATE_ACTIVITIES) - See Mandatory Procedures for further details.
Note: The 3 above jobs run in the Night Audit when PMS is Active.

S&C & PMS:

Synchronize S&C Data Mart (SYNCHRONIZE_DATAMART) - Allows the user to sync Booking Production, Rooms Snapshot and Catering revenue data between their respective tables.
Address Cleansing (ADDRESSDOCTOR)
