# Utilities

**Topic**: Utilities
**Category**: General
**Source**: Utilities\General\Utilities.md
**Generated**: 2025-10-09T10:55:28.709Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Utilities

---

## Documentation Content

# Utilities

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/utilities.htm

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
Utilities

This topic pertains to the following Utilities functionality:
Automatic Log-off:

OXI and OXI_HUB interfaces have automatic log-off capability. In OPERA there is a Generic Setting called SESSION TIME OUT. (Setup > Application Settings > GENERAL > Settings) When it is set to 'Null' then there will never be an auto log-off for system users. When it is set to value '1-99' it will disconnect any logged in user when the application has been inactive or idle for that amount of time. There is a built in of 5 minutes when the parameter is being used.

Example: When SESSION TIME OUT is = 10, then the built in 5 minute interval plus the 10 minute value will = 15 minutes. So that when the application has been inactive/idle for 15 minutes then a Re-login screen will greet any user upon return.

Advantages:

No record, (Profile, Reservation, Rate, etc) is left open so that other users cannot update it
Remote stations inaccessible late at night can be logged off when forgotten without causing issue to late night staff.Quick Keys:

F7 Key. Will set a specific OXI screen you want to always see upon login.

Example: If you are on the Message Status screen and you want to have this pop up after login, while this screen is open press F7 key. A prompt message will open and you click OK to confirm the selection of your screen.
F8 Key. Will log out the current system user so that another can login.
Hot Keys:

TAB + ALT. Using the Tab and Alt key together will allow you to switch/toggle between open applications on your desktop. This is great if you have more than one OPERA application open, such as OXI and your PMS.

ALT + (underscored letter). Will allow you to keyboard navigate round the application. Where you find an underscored character (A) you will be able to use these keys to get there or apply a function.

Example:  You want to Close out of a screen. You see that the (C) is underscored on the screen. Use the ALT key and the underlined letter and you will be able to Close the screen you were on.
Example:  You are logged into the OXI interface and you want to get to the Message Status screen. Using the combinations of ALT+S and then SHIFT+M, and Message Status screen is open. (Access to underscored letters in mini menus is SHIFT + the Letter)
ALT + (numeric). Will allow you to keyboard navigate through OXI Tabs on a screen. Where you find (1-9), usually before a word, use the ALT key and the number and you will see your screen update. (Examples below where you find them the most.)

Message Status screen tabs:  Go to OXI > Interface Status > Message Status screen.
Resync module tabs:  Go to OXI > Utilities > Resync > Resync screen.Screen Tips:

Double Click. Where to use?

In OXI's Message Status screens. When you are working in the Message Status screens and you want to see the message that you are working on without using the Show XML tab. Highlight the message and Double Click, the message and all applicable Errors and or Warnings that it may have will open in a new screen for you to review all at one time. If you have the Optional Warnings on your screen to see those warnings included you must have it checked active.

Search Engine. Use various combinations of the fields to narrow down data. Instead of looking at all information at one time. Select Search button when ready.

Purge. Use Purge with the Search engine filters to only delete what you have searched for. Or you can select specific messages, mark with X, and then only delete those particular messages.

Reviewed. Use when messages have been looked over and no longer require attention. Mark with X, and click Reviewed button and upon your next refresh of information it will be hidden from view. To see all reviewed message in another refresh, check the Include Reviewed parameter in the Search filter area.

Sort. The Message Status screen can be sorted by double-clicking on a particular column.

MSG ID. Since OXI stores the original external system ID for incoming and outgoing messages, you can easily find out which OXI result belongs to which incoming message: compare the Msg Id from the MESSAGES FROM EXTERNAL SYSTEM with the Msg ID on the MESSAGES TO EXTERNAL SYSTEM. When you have a match, as these are the same.
Services and Processors
For OXI interface:

The Start/Stop Processor is located under Interface Status > Start/Stop Processor.

The Services that generate status for the Start/Stop Processor are located on the Database Server.

You must have Administrator permissions to access this machine and service.
Go to that machine and login; Start > Settings > Control Panel > Administrative Tools > Services.
The name of the service is called (i.e. OPERA Interface for [name]). Interface names included are: (OPERA Interface for Pegasus/UNIREZ/FTCRS/Holidex etc.).For OXI_HUB interface:

The OXI_HUB interface does not carry Start/Stop Processor as our OXI interfaces do. Instead this is handled by the Queue Manager [ORS].

Go to the machine and login; Start > Settings > Control Panel > Administrative Tools > Services.
Service name is Micros-Fidelio Queue Manager [ORS].
Highlight service and right-click for service options.
Select Restart from the menu. The service will be Stopped/Restarted in one step.Internal Status for Processors:

Troubleshooting actual status of Interface Monitor, has been enhanced to assist any end user at a glance. OXI_HUB Interface Monitor replaces the older Central Interface Monitor application. Go to OXI_HUB and login. Path to Interface Status > Interface Monitor.

Color Legend:

Stop – Aqua
Run – Green
Fail – Red
Not Available – Yellow
Other - Pink
