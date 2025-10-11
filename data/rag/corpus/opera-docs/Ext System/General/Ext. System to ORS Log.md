# Ext. System to ORS Log

**Topic**: Ext System
**Category**: General
**Source**: Ext System\General\Ext. System to ORS Log.md
**Generated**: 2025-10-09T10:55:19.201Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Ext System

---

## Documentation Content

# Ext. System to ORS Log

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/ext_system_to_ors_log_oxi_hub.htm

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
Ext. System to ORS Log

This screen displays all messages that have been received in ORS from the external system. It also shows when errors and warnings have occurred during message processing.

Example: Ext System to ORS Log screen.

Search Fields

Enqueue from/to. Start and End dates for transmitted messages.

Interface ID. Interface ID for the filter. This is useful when you have multiple interfaces running at the same time and would like to display only the messages of one interface. The interface ID is required when using the ‘Msg contains’ search and you have multiple interfaces active.

Property. The property ID provided by the external system.

Chain. A Chain Code filter.

Module. Module the filter should be set for. This option shows a list of all available interface modules (e.g., reservations, profiles, results, etc.) A module would only be shown if a message for that module has already been processed. The module is required when using the ‘Msg contains’ search and you have multiple interfaces active.

Status. Filter for a message status. Available message statuses for selection here are; FAIL, HALTED, NEW, PROCESSING, SUCCESS, SUSPENDED, and WARNING.

Ext Msg ID from. Starting message ID for this display filter.

Ext Msg ID to. Ending message ID for this display filter.

Ext Ref No. ORS confirmation numbers for all processed reservation messages are available in this display filter.

ORS Msg ID. Move the status bar on the message status screen further to the right and you see a few more columns. OXI_HUB creates a unique sequential ID for each received message, which will be used for tracking and error handling internally.

Error Type. Select the down arrow and choose an error type from the LOV to filter search results by a specific error type. The following values are available for selection: A - SEARCH ALL, E/O - ERROR, T - OPTIONAL WARNING, and W - WARNING.

Error Contains. Enter partial text for an error message or copy and paste a complete error message into this field to search for a specific error message that was logged.

Note: You must select an Interface Id and Module along with the error message text to search for messages with specific errors/warnings.

Msg Contains. Powerful new search tool that allows you to search for contents inside a message.

It requires a module and an interface ID in case you have multiple interfaces installed.
This tool further offers an And and Or condition where you can type in a content string into the first line, select the condition, and type the other content string into the second line.
The search is case sensitive, which means the content entered here must have exactly the same case as it is in the message.
For a total view of a longer search string, you can double-select on one of the search lines and a windows will open that allows up to 1000 character or search string.
Whole word only. Flag to allow the Msg Contains field to search for only the word you are looking for in the XML messages. When not checked the search engine will search for the value also within any context.

Include reviewed. If you have messages checked as reviewed by double-clicking the very first column to the left within a message line, you can set this flag to include them in the view or not. Messages would be checked as reviewed if they contain errors and warnings, and have been verified or resolved. The review check would indicate to others that this errors/warning has already been taken care of and does not need further attention.

The middle part of the Ext System to ORS Log screen is the real message status screen and shows the process status of business events. The Search Filter can be set to help find certain business events in this status screen.
Message Status Screen Display Grid

X. This column is used to mark a message either Reviewed, ReQueue or Purge functionality.

Interface ID. The interface ID this message was created for. This is useful in case you have multiple interfaces running.

Property. The property ID provided by the external system.

Module. Data module of incoming message. This identifies the kind of message received (e.g., reservation, profile, rate, allotment, rate restriction, inventory, result).

Ext Msg ID. The external system needs to send a unique sequential ID for each sent message, which will be used for tracking and error handling internally.

Note: Some external systems might not send the unique number but it will not hinder OXI being able to process the message.

Status. Shows the status of the message transmission:

FAIL - shown in case the message was rejected by OXI_HUB. Possible reasons for failure can be viewed in the Error Messages.
HALTED - shown when a message transmission is paused.
NEW - shown to indicate a message is New.
PROCESSING - shown to indicate that the message is still being processed.
SUCCESS - shown in case of a successfully processed message.
SUSPENDED - shown to indicate that a message has been stopped completely.
WARNING - shown in case the message has produced mandatory warnings. See List of Warnings.
Process Status. Shows the status of the message processing:

PROCESSED means that the message was processed successfully into OPERA.
REPROCESS shows if you have used the REPROCESS button to enqueue the message again after error correction or similar.
Enqueue Time. Time when the message was enqueued by the OXI_HUB queue service.

Ext Ref No. This column contains the external system confirmation number. It shows the reservation number for a reservation or the block reference number for a block message. For all other modules it remains blank.

Process Time. This column shows the actual time it was processed into OPERA.

ORS Msg ID. Move the status bar on the message status screen further to the right and you see a few more columns. OXI_HUB creates a unique sequential ID for each received message, which will be used for tracking and error handling internally.

R. Indicates messages that have already been marked as reviewed.

The lower part of the Ext System to ORS Log is split into a Show XML section for the messages and a part for Errors and Warnings.

The Show XML option allows viewing of the original external system format and the XML message format.
The Warnings and Errors section shows details of all errors and warnings that have occurred during message transmission.Buttons

Print. Works with a minimum of one sort filter to allow you to print a report of all Errors & Warnings for the interface. This report can even be narrowed down further by using the sort fields Module and Enqueue From/To.

Purge. This is the manual purge option for OXI_HUB status table entries. The purge is based on the filter criteria selected. This option can be used if an immediate clean up of the files in the status table is desired.

Note: If the purge is used without any filter, all messages will be removed from the message status tables. A warning message will appear with the default set to NO.

Search. Initiates the search function.

Show XML. Shows the XML message details. After selecting this tab only a part of the message appears. You can double-click into the message to fully view it with your linked browser.

Auto refresh. Select this function in order to see the status screen automatically updated whenever you toggle between the message status tabs.

Auto display XML. Select this function to automatically display the upper part of the XML message when you move between records in the message status screen.

Refresh. Refresh the display of the message status screen. When loading the status screen, the message display has to be refreshed to see the latest entries.  Once the screen is loaded, you will use this button to refresh the display if some time has passed since the last refresh. New messages will only be displayed after the use of the refresh button. It can also be used to remove any search criteria you have formerly set on the message status screen.

Reviewed. Indicates messages that have already been marked as reviewed.

Load File. Pick up a file manually from a directory to receive it into OXI_HUB. This is a helpful tool when testing an XML message download directly from within OXI_HUB. This is only recommended for interfaces that use XML message format.

Reprocess. Reprocess a specific message. This is useful in case the original transmission was unsuccessful. You can correct the error, for example, by adding the necessary code to the conversion table, and reprocess the same message again from this screen. If the download problem cannot be solved through user correction at this stage, the message needs to be corrected in the external system and has to be sent again.
Results Section

Show XML. Shows the XML message details. After selecting on this tab only a part of the message appears. You can double-click into the message to fully view it with your linked browser. In a thick client environment a browser can be linked through the Registry Settings under FORMS60_EDITOR. Our suggestion is to use the internet explorer here.

Show Ext. This option is available for external systems that do not directly create XML messages. In that case, the original message format before conversion into XML can be viewed here.

Extract XML. Allows the user to export the whole XML message to a local directory for OPERA Support purposes.

Extract Ext. Allows the user to export the external systems message to a local directory for OPERA Support purposes. The external system may have a different file format, as is the case with Holidex TPI, Pegasus AMF, etc.

Reprocess All. Allows all messages to be reprocessed or just individually selected records.

Review All. Select to mark all messages in the grid as reviewed.

Errcode. Error code in case the selected Result message has returned a warning or an error

A positive number identifies a warning, for example, 1
A negative number identifies an error, for example, (-) 99
A zero number identifies successful update, for example, 0
Error Text. The explicit description of the warning, error or successful status that happened for Result message.

Date & Time. The Result date stamp will reflect as MM/DD with time stamp of HH:MM:SS. The Result message time stamp is reflecting when it was processed by OXI_HUB. If the result message comes more than once, then the Results section will display multiple entries.
Errors and Warnings Section

Optional Warnings. This box can be flagged to see warnings of type T (tentative) that have occurred during message transmission. These warnings normally indicate that conversion could not be applied or that a default has been used. These warnings are not critical and can therefore be suppressed by blanking out this flag. It is however recommended to clean up conversions and default problems in OXI_HUB to achieve absolute data accuracy.

Errcode. Error code in case the selected message has returned a warning or an error

A positive number identifies a warning, for example, 1
A negative number identifies an error, for example, (-) 99
Error Text. The explicit description of the warning or error that occurred for the selected message. Refer to the appendices at the end of this document for more details.

Type. Type of error or warning for selected message. This will display from Highest to Lowest severity on the screen.

Type E, indicates the Highest Error Level. This error type will be highlighted in RED text.
Type O, indicates an Oracle Error. This error type will be highlighted in RED text
Type W, indicates a Low Level Warning. This error type will be highlighted in BLUE text.
Type T, indicates an Optional Warning. This error type will be highlighted in BLACK text.
Type I, indicates pure information messages such as profile match information.
See Also

Running_and_Maintaining_the_OXI_HUB_Interface
Error Messages
List of Warnings
