# Forecast Processor

**Topic**: Forecast Processor
**Category**: General
**Source**: Forecast Processor\General\Forecast Processor.md
**Generated**: 2025-10-09T10:55:19.675Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Forecast Processor

---

## Documentation Content

# Forecast Processor

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/forecast_processor.htm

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
Forecast Processor

The forecast processor is a stand-alone process that populates and updates various summary tables (e.g., RESERVATION_SUMMARY) in the OPERA database with information from selected business events. These tables, in turn, provide fast access to the types of real-time information displayed on the Control Panel, House Status screen, and in various OPERA reports.

Note: When performing a database backup, the forecast processor may need to be stopped depending on the type of backup being performed.

The following are a couple of types of backups where the Forecast Processor would need to be stopped:

Cold or Off-line Backups
Hot or On-line Backups
RMAN (Recovery Manager) Backups
Accessing Forecast Processor

The forecast processor is started and stopped from the Forecast Processor Status screen. To display this screen, select Utilities > Processors > Forecast Processor.

Note: OPERA v5.5.0.0+ has the functionality for managing processors across schemas (synonym). Users in one schema can access another schema and select Utilities > Processors and Start and Stop the desired processor, independent of OPERA v5.5.0.0+.

The Forecast Processor Status screen shows the following information for each database schema forecast processor that has been configured.

ID. ID number automatically assigned to the process.

Inst. ID. ID number for the number of instances the process has been ran.

SID. Session identification number.

Started By. Database schema running the forecast processor (if it is running).

Started On. Date the forecast processor was started.

Started At. Time the forecast processor was started.

Status. Status of the forecast processor:

Waiting - Forecast processor has been started. It automatically checks for new business events to process every few seconds, or you can select the Refresh Data button to force immediate processing of business events. Once processing begins, Waiting is replaced by Running.
Running - Forecast processor has been started and has begun regularly checking for business events to process.
Events Read. Number of business events that have been processed since the forecast processor was last started.

The following information is shown in the boxes below the grid.

Events Pending. Number of business events awaiting processing.

Events Failed. Number of business events for which the forecast processor was unable to obtain data. Select the Requeue Failed button to attempt to reprocess failed business events.
Forecast Processor Options

Select the appropriate button to perform the following tasks:

Start. Start the forecast processor.

Stop. Stop the forecast processor.

Setup. Select to setup the number of Forecast Processor Threads. Threads are independently executable parts of a program and can be executed concurrently.

Refresh Data. Select to update the information.

Requeue Failed. Select this button to reprocess failed business events if shown in the Failed Events field.
