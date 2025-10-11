# ORS To Ext. System Log

**Topic**: OPERA Reservation System
**Category**: General
**Source**: OPERA Reservation System\General\ORS To Ext. System Log.md
**Generated**: 2025-10-09T10:55:22.943Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: OPERA Reservation System

---

## Documentation Content

# ORS To Ext. System Log

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/ors_to_ext._system_log_oxi_hub.htm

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
ORS To Ext. System Log

This screen shows messages and their status from ORS to an external system. It is the second stage after the Business Event Outqueue tab and shows the result of the message processing including errors and warnings.

Example: ORS to Ext System Log in the Message Status screen.

The upper section of the ORS to Ext System Log screen contains a Search Filter framed in yellow. Here you can filter out specific messages you would like to see on the status screen.
Search Fields

Enqueue from/to. Start and End dates for transmitted messages.

Interface ID. Interface ID for the filter. This is useful when you have multiple interfaces running at the same time and would like to display only the messages of one interface. The interface ID is required when using the ‘Msg contains’ search and you have multiple interfaces active.

Property. The property ID provided by the external system.

Chain. A Chain Code filter.

Module. Module the filter should be set for. This option shows a list of all available interface modules (e.g., reservations, profiles, results, etc.). A module would only be shown if a message for that module has already been processed. The module is required when using the ‘Msg contains’ search and you have multiple interfaces active.

Status. Filter for a message status such as FAILED, SUCCESS, WARNING.

Message ID from. Starting message ID for this display filter.

Message ID to. Ending message ID for this display filter.

ORS Ref No. ORS confirmation numbers for all processed reservation messages are available in this display filter.

OSN. Offline Sequence Number. For Print, Fax and EMail transmissions where they can be polled for re-send if property does not receive the information. Property specific sequence number for reservations sent off-line from OXI_HUB to external systems. The OSN is a number that can be put on the delivery notification easily and referenced easier for client notification. To re-send these types of messages highlight and use the REQUEUE button.

Action Type. Select the down arrow and choose a specific action type from the LOV to filter messages by a specific action type. The action type for the message displays under the Action column.

Error Type. Select the down arrow and choose an error type from the LOV to filter search results by a specific error type. The following values are available for selection: A - SEARCH ALL, E/O - ERROR, T - OPTIONAL WARNING, and W - WARNING.

Error Contains. Enter partial text for an error message or copy and paste a complete error message into this field to search for a specific error message that was logged.

Note: You must select an Interface Id and Module along with the error message text to search for messages with specific errors/warnings.

Msg Contains. Powerful new search tool that allows you to search for contents inside a message.

It requires a module and an interface ID in case you have multiple interfaces installed.
This tool further offers an And and Or condition where you can type in a content string into the first line, select the condition, and type the other content string into the second line.
The search is case sensitive, which means the content entered here must have exactly the same case as it is in the message.
For a total view of a longer search string, you can double-click on one of the search lines and a windows will open that allows up to 1000 character or search string.
Whole word only. Flag to allow the Msg Contains field to search for only the word you are looking for in the XML messages. When not checked the search engine will search for the value also within any context.

Include reviewed. If you have messages checked as reviewed by double-clicking on the very first column to the left within a message line, you can set this flag to include them in the view or not. Messages would be checked as reviewed if they contain errors and warnings, and have been verified or resolved. The review check would indicate to others that this errors/warning has already been taken care of and does not need further attention.
Buttons

Print. Works with a minimum of one sort filter to allow you to print a report of all Errors & Warnings for the interface. This report can even be narrowed down further by using the sort fields Module and Enqueue From/To.

Search. Start the search after you have selected the filters for the message display.

Purge. This is the manual purge option for OXI_HUB status table entries. Purge is based on the filter criteria selected. This option can be used if an immediate clean up of the files in the status table is desired.

Warning!  If the purge is used without any filter, all messages will be removed from the message status tables. A warning message will appear with the default set to NO.

Show XML. Shows the XML message details. After selecting this tab only a part of the message appears. You can double-click into the message to fully view it with your linked browser.

Auto refresh. Select this function in order to see the status screen automatically updated whenever you toggle between the message status tabs.

Auto display XML. Select this function to automatically display the upper part of the XML message when you move between records in the message status screen.

Reviewed. Indicates messages that have already been marked as reviewed.

Refresh. Refresh the display of the message status screen. When loading the status screen, the message display has to be refreshed to see the latest entries. Once the screen is loaded, you will use this button to refresh the display if some time has passed since the last refresh. New messages will only be displayed after the use of the Refresh button. It can also be used to remove any search criteria you have formerly set on the message status screen.

ReQueue. Requeue a formerly processed message. This is useful in case the original transmission was unsuccessful.

Tip:  You can select multiple messages to be resent.

Reprocess. This function allows you to cycle message back through the business events, Conversion and Defaults in case of changes being made to Conversion or Defaults after a message should be Failed or have a Warning returned after the initial processing.
Message Status Display Grid

The middle part of the  ORS to Ext System Log screen is the real message status screen and shows the process status of business events. The Search Filter can be set to help find certain business events in this status screen.

X. This column is used to mark a message either Reviewed, ReQueue or Purge functionality.

Interface ID. The interface ID this message was created for. This is useful in case you have multiple interfaces running.

Property. The property ID provided by the external system.

Module. Data module of incoming message. This identifies the kind of message received (e.g., reservation, profile, rate, allotment, rate restriction, inventory, result).

Action. The specific business event for this transaction.

ORS Msg ID. OXI_HUB creates a unique sequential ID for each received message, which will be used for tracking and error handling internally.

Status. The status of a sent message from OXI_HUB. Options are:

FAILED – the message has failed in the external system during upload. The exact reasons depend on the specific system and can be reviewed in the Errors and Warnings section of the screen. See List of Errors.
PROCESSED – simply notifies that the message was processed by OXI_HUB. It has still not been delivered by the service, at which time it would turn into SUCCESS. If the messages status does not change from PROCESSED into SUCCESS, make sure that your OXI_HUB service is running and that the communication details are set correctly.
REJECT – shown in case OXI_HUB rejects the message from upload since vital data is missing or the upload file cannot be built.
RESULT FAILED - the external system has sent a result for this message and has informed that the message was unsuccessful on external system side. The exact reasons depend on the specific system and can be reviewed in the Errors and Warnings section of the screen.
RESULT SUCCESS – the external system has sent a result for this message and has informed that the message was successfully updated on external system side.
SUCCESS – Message has been delivered to the external system by the OXI_HUB service
Note: Due to the large number of messages generated by Datamart, OXI will automatically remove all successful Datamart messages from the OXI Message Status screen after they process. To accomplish this, the parameter SEND DATAMART MESSAGES must be set to FMR.

WARNING - The message has been processed successfully but still created a mandatory warning that needs to be reviewed in the Errors and Warnings section of the screen. See List of Warnings.
Enqueue Time. Time when the message was enqueued by the OXI_HUB queue service

ORS Ref No. This column contains the ORS confirmation number. It shows the reservation number for a reservation or the block reference number for a block message. For all other modules it remains blank.

OSN. Offline Sequence Number, for Print, Fax and EMail transmissions.

Linked Msg ID. Move the status bar on the message status screen further to the right and you see another column. This is the external system message ID in case ORS sends a result to the external system.
Results Section

Show XML. Shows the XML message details. After selecting on this tab only a part of the message appears. You can double-click into the message to fully view it with your linked browser. In a thick client environment a browser can be linked through the Registry Settings under FORMS60_EDITOR. Our suggestion is to use the internet explorer here.

Show Ext. This option is available for external systems that do not directly create XML messages. In that case, the original message format before conversion into XML can be viewed here.

Extract XML. Allows the user to export the whole XML message to a local directory for OPERA Support purposes.

Extract Ext. Allows the user to export the external systems message to a local directory for OPERA Support purposes. The external system may have an different file format, as is the case with Holidex TPI, Pegasus AMF, etc.

Reprocess All. Allows all messages to be reprocessed or just individually selected records.

Review All. Select to mark all messages in the grid as reviewed.

Errcode. Error code in case the selected Result message has returned a warning or an error

A positive number identifies a warning, for example, 1
A negative number identifies an error, for example, (-) 99
A zero number identifies successful update, for example, 0
Error Text. The explicit description of the warning, error or successful status that happened for Result message.

Date & Time. The Result date stamp will reflect as MM/DD with time stamp of HH:MM:SS. The Result message time stamp is reflecting when it was processed by OXI_HUB. If the result message comes more than once, then the Results section will display multiple entries.
Errors and Warnings Section

The Errors and Warnings part shows details of all errors and warnings that have occurred during message transmission.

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
Type R, indicates Result information linked up to original sent message. This type will be highlighted in RED text.What do the Warning Types Mean?

Type T (optional)  - just an information type of message usually carrying additional information for missing conversion, or the reason for applied defaults. An optional warning is not fatal and the message is still being processed. Action required based on these warnings would be a check and correction on conversion codes, defaults, and parameters.
Type R (result) – this is the response from an external system for a message sent by OXI_HUB. Results indicate whether the other system has received the message properly or if any problems have occurred. Action required is based on the result.
Type W (warning) - necessary alert to notify that some information requires attention. This mandatory warning is applied when OXI_HUB had to change vital information in order to process the message successfully. The warning could be about missing conversion codes, false defaults, or omissions of certain data elements. Action required is a correction in the OXI_HUB configuration.
Type E (error) and O (oracle) – these errors are fatal and OXI_HUB fails the message if these occur. Oracle or system errors apply for severe problems, such as missing parts in the XML message received, database access, or communication problems. Errors and Oracle errors require immediate attention as the rejected message may lead to inventory imbalances between the two systems.
See Also

Running_and_Maintaining_the_OXI_HUB_Interface
List of Known Errors
List of Known Warnings
