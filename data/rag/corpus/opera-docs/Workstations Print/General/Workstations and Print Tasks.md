# Workstations and Print Tasks

**Topic**: Workstations Print
**Category**: General
**Source**: Workstations Print\General\Workstations and Print Tasks.md
**Generated**: 2025-10-09T10:55:29.090Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Workstations Print

---

## Documentation Content

# Workstations and Print Tasks

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/workstations_2.htm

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
Workstations and Print Tasks

Select Configuration > Setup > Workstations to enable workstations for users to make direct connections to file and printer resources at OPERA servers. Each workstation that will be used to run the OPERA application must be registered with the application. The workstation domain and computer name are used to identify each individual workstation to the application. OPERA uses this information to determine where output, such as folios and reports, should be printed. Workstations are defined by referencing both the domain and computer name.

The Workstations screen shows all the defined workstations for the property. The logged on user's workstation is highlighted in light blue.

Note: OPERA automatically creates a new workstation record when a workstation is added to the network (i.e., when a user logs into OPERA from a new workstation). You must, however, add print tasks for the new workstation. For convenience, you can copy, or attach, the print tasks from another workstation to the new workstation. See Attach Print Tasks From, discussed under Adding and Editing Workstations, below.
Search Criteria

Station. Enter the name or the first part of the name of the workstation.

Description. Enter the description, or the first part of the description, of the workstation.
Search Results Grid

Station. Network name of the workstation.

Description. Description of the workstation.
Adding and Editing Workstations

Select the New button to add a new workstation to OPERA. To edit an existing workstation, highlight your choice on the workstations screen and select the Edit button. The Workstations - New or Workstations - Edit screen appears.

Station. The workstation name uniquely defines each computer or workstation on the network. Enter the name or code for the corresponding workstation (e.g., HOTEL\FD01, HOTEL\FD02, HOTEL\CC01, HOTEL\RSV01).

Description. Identify the physical location of the workstation. Enter a description that exactly defines where the corresponding workstation is located (Front Desk Left, Front Desk Center, Credit Controller, Reservations 1).

Swipe Reader Attached. Select this check box if there is a credit card reader attached to the defined workstation. It can be quite useful if you mark workstations with a credit card reader by adding "(CC)" at the end of the description in the Description field.

UPC Scanner Attached. Select this check box if there is a UPC scanner attached to the defined workstation. A User Activity Log will be created when this is selected.

Reader No. Available when the Swipe Reader Attached check box is selected, select the type of reader that is attached to the workstation from the drop down list of values.

Software ID. Enter the version number for the software reader device as assigned by the reader device manufacturer. This value entered here will override the property level value entered for the Credit Card Reader Configuration for this workstation only.

Chip and PIN Device Available. When the IFC > CHIP AND PIN application parameter is set to Y, a special Chip and PIN card reader must be available to the OPERA workstation and the Chip and PIN check box must be selected to use this functionality with the workstation (See Chip and PIN for details).

Fiscal Printer Attached.  Available if  the CASHIERING > FISCAL FOLIO PRINTING application function is set to Y. Select this check box to enable printing fiscal folios from this workstation.

Attach Print Tasks From. Add print tasks from another workstation. Select the down arrow to choose the workstation from the Workstations list of values.

Note: You cannot edit print tasks that have been attached from another workstation. You can, however, delete those you do not need and attach other individual print tasks. Select the Print Tasks button from the Workstations screen to add or edit individual print tasks.
Print Tasks

Print tasks are used to define the specific printer where various printed output from OPERA should be processed when requested from each workstation. To define the print tasks for a specific workstation, highlight the workstation from the Workstations screen and select the Print Tasks button. The Print Tasks screen appears. This screen displays the printer tasks that are attached to this specific workstation and allows you to add new ones.

Note: Only global and the property the user is logged into print tasks are displayed on the Print Tasks screen.
Search Criteria

Print Task. Enter the name or the first part of the name of the print task.

Printer Description. Enter the description, or the first part of the description, of the printer that handles the print task.

Physical Device. Enter the network pathname or the first part of the network pathname of the printer.
Search Results Grid

X. An X in this column selects the print task for modification or deletion.

Print Task. Name of the print task.

Printer Description. Description for the current printer where the print task will be directed.

Physical Device. Name of the local printer (set in Windows printer configuration) or UNC path to the network/shared printer.

Property. Available when the OPP_MHOT Multi-Property add on license is active. Property with which the printer is a associated. If blank, the printer is valid at all properties. (See Printers for details on printer configuration.)

D. An X in this column indicates a print task that is not directly configured for the current workstation, but is configured for another workstation (or "domain station")  from which it has been attached. The workstation from which the print task was attached is shown in the lower part of the screen when the print task is highlighted. Such print tasks cannot be edited or deleted except when selected from the Print Task screen belonging to the workstation for which they were configured. See the description for Attach Print Tasks From, above, for information on attaching print tasks.
Adding and Editing Print Tasks

Select the New button from the Print Tasks screen to add print tasks and their associated printers to the current workstation. Or highlight a print task and select the Edit button to modify a print task/printer association. The Print Tasks - New or Print Tasks - Edit screen appears.

Note: You cannot edit print tasks that have been attached to this workstation from another workstation. (These print tasks have an X in the D column.) See Attach Print Tasks From discussed under Adding and Editing Workstations, above.

Printer. Select the down arrow to choose the printer that will handle this print task.

Print Task. Select the down arrow to choose the print tasks that you want to have printed on the printer you selected in the Printer field. The multi-select Printer Tasks list lets you attach more than one print task at a time for each printer.

Warning! You cannot set up duplicate print tasks to the same printer.

Note: If you set up duplicate print tasks to different printers, the print task will be executed multiple times. For example, if print task GST FOLIO is configured twice for your workstation — once for printer Xerox1 and once for printer Xerox2 —  folios will print at both printers when the print task is invoked from your workstation.

The main print tasks available in OPERA are listed here:

Print Task Name

Function

AR FOLIO

Folios from Within an AR Account
(Available when the CASHIERING > ACCOUNTS RECEIVABLES application function is set to Y.)

AR RECEIPT

AR Payment Receipt
(Available when the CASHIERING > ACCOUNTS RECEIVABLES application function is set to Y.)

CASHIER CLOSE REP

Cashier Closure Reports

CHECK PRINTER

Commission Checks
(Available when the OPP_COM Commission Handling add-on license is active.)

CHECK XANGE

Check Exchange
(Available when the CASHIERING > FOREIGN CURRENCY HANDLING application function is set to Y.)

CONF LETTER

Confirmation Letter

CONF LETTER EMAIL

Confirmation Letter Email Task

CONF LETTER FAX

Confirmation Letter Faxing Task

DATA CARD

Data Cards. The Data Card print task is used to print/emboss the name of the guest or any other information directly on the data/key card. A specialized datacard machine is needed to complete this task.

DEFAULT EMAIL

Default E-mail for the Property

DEFAULT FAX

Default fax for the Property

DEP RECEIPTS

Deposit Receipts
(Available when the CASHIERING > DEPOSIT HANDLING application function is set to Y.)

FOREIGN CURR XANGE

Foreign Currency Exchange Receipt
(Available when the CASHIERING > FOREIGN CURRENCY HANDLING application function is set to Y.)

GST FOLIO

Guest Folios

GST MSG

Guest Messages
(Available when the FRONT DESK > MESSAGES application function is set to Y.)

HOUSEKEEPING

Housekeeping Tasks

INFO FOLIO

Information Folio

LABELS

Labels

LIST REP

List and Reports

MAILINGS

Mailings

NA REPORTS

End of Day Routine Reports

OWNER STATEMENT

OVOS Owner Statement
(Available when the OPERA VOS license code is active.)

PAIDOUTS

Paid Out Receipts

PASSER FOLIO

Passerby Folios
(Available when the CASHIERING > PASSERBY application function is set to Y.)

POST IT

Used when printing folios/receipts for Post It transactions.

REG CARD

Registration Cards

REMINDER

AR Reminder Letters
(Available when the CASHIERING > ACCOUNTS RECEIVABLES application function is set to Y.)

REMINDER FAX

AR Reminder Faxes
(Available when the CASHIERING > ACCOUNTS RECEIVABLES application function is set to Y.)

STATEMENT

AR Statements
(Available when the CASHIERING > ACCOUNTS RECEIVABLES application function is set to Y.)

STATEMENT FAX

AR Statement Fax
(Available when the CASHIERING > ACCOUNTS RECEIVABLES application function is set to Y.)

VOUCHERS

Voucher Printing

(Available when the RESERVATIONS > VOUCHERS application function is set to Y.)

See Also

Folio Print Tasks
Chip and PIN
