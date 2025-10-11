# City Ledger Transfer

**Topic**: City Ledger
**Category**: General
**Source**: City Ledger\General\City Ledger Transfer.md
**Generated**: 2025-10-09T10:55:16.279Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: City Ledger

---

## Documentation Content

# City Ledger Transfer

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/city_ledger_transfer.htm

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
City Ledger Transfer

The City Ledger Transfer option is used to transfer revenue data to the external system. OPERA collects the data from the appropriate Front Office files and writes them into an ASCII file. The file name is defined in the Setup > System Configuration > External > Back Office > Define Records option and will usually contain the date of the transfer; for example, CL991231.001, (CL for city ledger and 991231 for the export date).

Note: If a property has the OPP_PMS license active, OPP_S&C license active, OPP_BO add-on license inactive, OPP_EXP add-on license inactive, OPP_ESM add-on license inactive, OPP_COM add-on license active, Commission>Positive Pay Check Export application parameter is inactive, and Exports>Country Export application function is inactive, the Configuration menu option for External will no longer display without any menu options.

Select Back Office Interface > Revenue Transfer to display the City Ledger Transfer screen.

Transfer From Date. Manually enter or select the calendar button to choose the beginning date to start the city ledger transfer with.

Transfer To Date. Manually enter or select the calendar button to choose the ending date to end the city ledger transfer with.

Last Export On. Displays the date of when the last city ledger transfer export was ran.
Buttons

Start. Begin the transfer status. The program will collect the data and write it to a file as the message Revenue transfer in process, please wait appears. The Transfer dialog box closes automatically when the transfer has completed. Once the system has completed the transfer, you are returned to the main menu. If, for some reason, the transfer could not be completed, an appropriate message is displayed. The interface always transfers revenue records one day at a time This means that if you need to transfer records for various days (for example, after a weekend), you will need to select this menu option several times, once for each consecutive day. The system will not allow you to skip days and always defaults to the date of the last transfer plus one.

Note: If a record does not exist when the download process is started, the download will wait 10 seconds before attempting to start the download again.
