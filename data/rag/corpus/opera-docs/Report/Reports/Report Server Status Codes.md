# Report Server Status Codes

**Topic**: Report
**Category**: Reports
**Source**: Report\Reports\Report Server Status Codes.md
**Generated**: 2025-10-09T10:55:25.583Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Report

---

## Documentation Content

# Report Server Status Codes

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/report_server_status_codes.htm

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
Report Server Status Codes

When a report is being prepared, the OPERA report server program generates the report before it is sent to the printer or other output is created. Report server status codes in the RW_SERVER_QUEUE table show the state of report processing activity. This information can be helpful when troubleshooting report printing problems.

Status Code

Description

1

Report is in queue. All report engines are busy processing other reports. Report will process when engine becomes available.

2

Report is opening. This may take some time for large reports.

3

Report is processing.

4

Report processing completed.

5

Report processing terminated with error. See Error field for further information.

6

Report server crashed while attempting to process the report. When preparing a report for print output, this may happen if the report server cannot communicate with the printer that handles the print task.

Ensure that the printer is available on the network, configured in OPERA (System Configuration>Setup>Printers), and online. Alternatively, the report might not be compatible with the currently installed OPERA release or the report may include invalid objects. Try resolving the problem by recompiling the report.

7

Report canceled. Resubmit the report.

8

Report server shut down. Restart the report server then resubmit the report.

9

Report server retrying report.

10

Report output being sent to printer or to file.
