# Revenue Transfer

**Topic**: Revenue
**Category**: General
**Source**: Revenue\General\Revenue Transfer.md
**Generated**: 2025-10-09T10:55:26.342Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Revenue

---

## Documentation Content

# Revenue Transfer

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/revenue_transfer.htm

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
Revenue Transfer

The Revenue Transfer option is used to transfer revenue data to the external system. OPERA collects the data from the appropriate Front Office files and writes them into an ASCII file. The file name is defined in the Setup>System Configuration>External>Back Office>Define Records option and will usually contain the date of the transfer; for example, RV991231.001, (RV for revenue and 991231 for the export date).

Select Back Office Interface>Revenue Transfer to display the Revenue Transfer screen.

Transfer From Date. Manually enter or select the Calendar button to choose the beginning date to start the revenue transfer with.

Transfer To Date. Manually enter or select the Calendar button to choose the ending date to end the revenue transfer with.

Last Export On. Displays the date of when the last revenue transfer export was ran.
Buttons

Start. Begin the transfer status. The program will collect the data and write it to a file as the message "Revenue transfer in process, please wait" displays. The Transfer dialog box closes automatically when the transfer has completed. Once the system has completed the transfer, you are returned to the main menu. If, for some reason, the transfer could not be completed, an appropriate message is displayed. The interface always transfers revenue records one day at a time This means that if you need to transfer records for various days (for example, after a weekend), you will need to select this menu option several times, once for each consecutive day. The system will not allow you to skip days and always defaults to the date of the last transfer plus one.

Note: If a record does not exist when the download process is started, the download will wait 10 seconds before attempting to start the download again.
