# OXI Central Monitor (Processor Status)

**Topic**: OPERA Xchange Interface
**Category**: General
**Source**: OPERA Xchange Interface\General\OXI Central Monitor (Processor Status).md
**Generated**: 2025-10-09T10:55:23.032Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: OPERA Xchange Interface

---

## Documentation Content

# OXI Central Monitor (Processor Status)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/oxi_centmon_processor_stat.htm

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
OXI Central Monitor (Processor Status)

When the Processors button on the Central Monitor screen is selected, the Processor Status screen displays. From here you can view the status of the processor and associated sub-processes as well as start, stop or restart the processor or sub-process.

Search Options

Site Code. Use this option to search by site code.

Interface. Use this option to search by Interface name.

Thread. Use this option to search by Thread.

Sub Process. Use this option to search by sub process.

Status. Use this option to search by Status.
Processor Status Results Grid

Interface. Displays the Interface name.

Sub Process. Displays the associated sub process for the interface.

Thread. Displays the thread for the interface.

Status. Displays the current status of the interface, for example, RUNNING, SHUTDOWN, STOPPED, etc.

Last Updated. Displays the number of seconds since the last time the processor was updated in the remote OXI.

Started. Displays a time and date stamp of when the interface was started.

Stopped. Displays a time and date stamp of when the interface was stopped.

Terminal. Displays the terminal name where the processor is running.
Buttons

Search. Use this option to search for a specific interface or sub process.

Refresh. Use this option to refresh the grid results. Selection of this option immediately initiates the following request to the properties filtered in the grid.

http://<servlet host>/OPERAjserv/OXIServlets/RemoteMonitor?action=QueryProcessorStatus

Restart. Use this option to restart an interface or sub process. When this option is selected you are prompted to confirm your choice with the following message:

Select Yes to proceed, or No to cancel the operation.

Shutdown. Use this option to shutdown an interface or sub process. When this option is selected you are prompted to confirm your choice with the following message:

Select Yes to proceed, or No to cancel the operation.

Start. Use this option to start an interface or sub process.

Stop. Use this option to stop an interface or sub process.

Close. Exits this screen.

See Also

OXI Central Monitor
OXI Central Monitor (Site Configuration)
OXI Central Monitor (Resort Groups)
OXI Central Monitor (Detailed Statistics)
OXI Central Monitor (Alerts)
OXI Interface Alert Configuration
