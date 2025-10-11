# Startup and Shutdown of the V3.X Interface Client (PMS)

**Topic**: Startup Shutdown
**Category**: Data Exchange
**Source**: Startup Shutdown\Data Exchange\Startup and Shutdown of the V3.X Interface Client (PMS).md
**Generated**: 2025-10-09T10:55:27.560Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Startup Shutdown

---

## Documentation Content

# Startup and Shutdown of the V3.X Interface Client (PMS)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/startup_and_shutdown_of_the_v3x_interface_client_(pms).htm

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
Startup and Shutdown of the V3.X Interface Client (PMS)

Check to see if the Interface Monitor is running by looking for a stoplight icon in the icon tray taskbar on the bottom right corner of the Interface PC.

Example:  Tray holds Stoplight icon that has Red light.

If the stoplight is present, perform a right click and select Show Status, it will bring up the monitor screen.
If the stoplight is not present, select the Stoplight on the desktop labeled (Interface Monitor or TWIV3) and the stoplight should appear in the icon tray. Once the stoplight is in the icon tray right click on the stoplight and select Show Status.
Note: The Interface Monitor does not need to be running for the Interface to be running.

The Interface Monitor displays the status of the services Running or Stopped on the Interface.

Example:  CIS/CRS HTTP Lookup Service in Stopped mode.

Example:  Micros Fidelio Interface Services and CRIS FO in Running mode.

Note:  For the Interface client to be running the MICROS-Fidelio Interface service, CRIS FO service must all display the word RUNNING beside them.
To Start services:

Start the Interface by right clicking on the Stoplight in the icon tray and select Start Interface. All three of the MICROS-Fidelio services, one at a time, will first turn to yellow and display the word Starting. The service’s names will then turn green and say Running.
To Stop services:

To stop the Interface, right click on the stoplight in the icon tray and select Stop Interface. All of the MICROS-Fidelio services will turn red and say Stopped
To Close Interface Monitor:

Right click on the stoplight in the icon tray and select Exit to close the Interface monitor. This will make the stoplight disappear from the icon tray.

Note: Selecting exit does not turn off the Interface; it will only exit from the monitor mode. The Interface startups automatically if the PC is rebooted.

If a V6 property runs a night audit or a file maintenance, the V3 connectivity status will show as yellow on the OXI_HUB monitor screen. This will indicate to users that the site is down for night audit or maintenance and that no interference is needed. Only if after 5 or more hours the yellow status has not changed back into green do we need to verify further. The yellow status shall help distinguishing a normal downtime from an unintentional one.
RQUpload Utility

The RQUpload utility is installed at the property on the V3 Interface PC. Identified and accessible through an icon on the PC desktop.

Business Rules on how the utility works:

V3 IFC will no longer resolve the RQ2 traces on its own.
The following V3 IFC registry setting MUST be set to "NO": \Micros-Fidelio\TWIV3\(Resort)\Reservation -->  CRSCOMMENTSONLY.
This ensures that (as designed), only RQ1 and RQ2 traces are uploaded from PMS.
There will be optional warnings in OXI_HUB that RQ1 and RQ2 are not defined as Comment Types.  This is ok and should be ignored.
Just resolving a trace in either V6 or ORS does not generate a message to the other system, however if any other items in the reservation are updated, the Update Reservation message (in either system) will update the trace statuses in the other system accordingly
Note: Currently this utility is in use with Shangri-La.
