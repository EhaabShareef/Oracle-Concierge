# Sales & Catering Interface Topics

**Topic**: Sales
**Category**: Data Exchange
**Source**: Sales\Data Exchange\Sales & Catering Interface Topics.md
**Generated**: 2025-10-09T10:55:26.764Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Sales

---

## Documentation Content

# Sales & Catering Interface Topics

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/sales_and_catering_interface_setup.htm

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
Sales & Catering Interface Topics

This two-way interface allows information to be exchanged between OPERA and Sales & Catering applications by way of transmitting ASCII files to folders on a shared directory. The Sales & Catering interface transfers all deduct and non-deduct blocks and booking changes to OPERA automatically. OPERA returns actual pickup and group booking changes back to Sales & Catering every night after the End of Day Routine. Any inventory change is sent to OPERA. OPERA does not send statistics of Day Use rooms and their revenue.
Interface Basics

Group bookings should always be created in Sales & Catering and later imported into OPERA.
Control of the booking should remain in Sales & Catering if the booking is still not definite and until individual reservations need to be entered in OPERA. All block changes are entered in Sales & Catering until the control of the Block is released.
The actual room rate in Sales & Catering, without tax and breakfast, should be entered in Guest Room Rate. This is later imported into OPERA and users must adjust the rate code in OPERA manually; as only the default rate code configured in the translation table is transferred.
The user should use the first line of Notes to type in the all inclusive rate (including taxes and breakfast), as this can be viewed when the block is imported into OPERA. Only the first 16 characters of Sales & Catering's booking notes is imported into OPERA.
Once the billing information is entered, this information can be viewed in OPERA, under 'Other Income/Billing'.
The price of breakfast in 'Other Income' must be entered to accurately forecast the correct revenue in Sales & Catering.
The Sales & Catering interface transfers all tentative and definite blocks as well as booking changes to OPERA automatically.
Inventory in Sales & Catering is never changed to zero because Sales & Catering does not send this information as an inventory change. Any other inventory change is sent to OPERA.
OPERA returns actual pickup and group booking changes to Sales & Catering every night after the End of Day Routine. OPERA does not send the statistics of Day Use rooms and their revenue.Sales & Catering Control vs. OPERA Control

ASCII files that are passed to OPERA contain a control flag. This flag determines whether control of the Block lies with OPERA or with Sales & Catering.

Once control of the Block is released to OPERA and the booking is Definite, Sales & Catering sends a file that contains a change to the control flag. OPERA's Sales & Catering interface first processes the block information contained in the file and then changes the status of the control flag in OPERA to Open for Pickup, which means that OPERA has control of the block.

The purpose of this interface is to pass ASCII files between OPERA and Sales & Catering. In the Sales & Catering module, it is possible to pass control of blocks to OPERA to allow users to make reservations against it. The OPERA user is only allowed to view the block details in OPERA and has no rights to modify or adjust details of the block, until that control is passed.

Block Control Scenarios

What happens if ...

Sales & Catering Controls the Block

OPERA Controls the Block

Users want to make changes to blocks?

Block changes are only possible in Sales & Catering and OPERA receives update.

Block changes are only possible in OPERA. Sales & Catering receives an update.

Cut-off date is reached?

OPERA cuts off the block. After the End of Day Routine the difference between OPERA and Sales & Catering is shown on a Discrepancy Report. Users need to adjust Sales & Catering manually.

OPERA cuts off the Block and sends an update to Sales & Catering after the End of Day Routine.

Sales & Catering User wants to link Accounts and/or Profiles in Sales & Catering?

OPERA only recognizes Sales & Catering's company profile if the Account ID sent by Sales & Catering is identical to OPERA's internal number.

When users link a Profile to a Block, OPERA sends the internal number to Sales & Catering. If it finds a match in the Account ID, the production figures are sent back to Sales & Catering.

A booking is Canceled?

OPERA is updated by the Sales & Catering Interface.

OPERA does not overwrite Sales & Catering's data. The cancellation must be done manually in Sales & Catering.

OPERA User enters the Block Code in OPERA?

After the OPERA End of Day Routine, Sales & Catering's Res-id field will be updated.

After OPERA's End of Day Routine, Sales & Catering's Res-id field will be updated.

Users enter Rates for a Booking?

If room the Rate field is sent to OPERA, it contains the default Rate code Sales & Catering.

Users must update the Rate Code field manually in OPERA, then select the option Refresh Rates.

OPERA Module Requirements

To configure OPERA's Sales & Catering Interface:

Ensure that the Sales & Catering License Code (OPP_ESM) is active with valid information.
Initialize the path for importing files; select Configuration > External > Sales & Catering > Miscellaneous.
Establish a directory for Sales & Catering Import Files.
Enter a valid Property Code. Enter the number of days for Availability Export (365).
Select OK. The OPERA import functionality will pull its files from the newly established directory.
Map the OPERA and Sales & Catering codes.
Select Configuration > Setup > External > Map S&C Codes. Record Type list of values are Source, Reservation Method (not always recognized by the Sales & Catering system), Room Type, and Market.
Select OPERA codes for all record types and match them with the Sales & Catering Sales codes to be used.
Select OK > Save > Close.
Select the Export File generated by OPERA.
Cutover. Manually enter Block Codes, Descriptions, Start and End Dates from the existing Block Codes in Sales & Catering or previous OPERA data.

Manually enter the Sales & Catering Internal ID on the Link form under the Internal ID column so that the Block Codes in Sales & Catering can reconcile with OPERA during the cutover process.
Indicate in the Block Control column with Yes/No (Yes/No) if Sales & Catering (External Control) or OPERA have control of the block. The path to the screen is Configuration > External > Sales & Catering > Link Files.
Enter Block information including Internal ID. Select Save > Close.
If any modified block files are sent and the initial block cannot be found a new block header will be created at the time of import.
Export File Location - General Information

The location of the directory where OPERA export files are stored is defined in the default_<servername>.env file environment variable, FORMS90_output. At installation, this variable is set to D:\micros\opera\export. Use oappcfged.exe to make configuration changes.

As an alternative to mapped drives, UNC (Universal Naming Convention) network share paths (e.g., \\app_server1\micros\opera\export ) are also supported.

Note: For zipping of export files to work correctly (e.g., automatic zipping of night audit files when the End of Day > End of Day Reports to be Zipped parameter is set to Y), the environment variable setting must use a mapped drive letter on the application server and cannot use a UNC (Universal Naming Convention) path. This is a limitation of PKZIP, a DOS utility, which does not recognize UNC pathing. For example, the path could be D:\MICROS\OPERA\EXPORT but cannot be \\<machinename>\MICROS\OPERA\EXPORT. Sites using UNC pathing may employ OS folder compression in lieu of zipping.
Additional Export/Import File Location Configuration for Third-Party Program Interfaces

The following information is provided to assist in configuring OPERA systems which exchange (export and import) information to and from third-party systems such as a Sales & Catering system.  You will need to create (or ensure that there are) two local directories (folders) on the application web server as explained in the following sections.
Import Module (FORMS90_input)(Transmit)

With this module, ASCII files residing in the designated folder will be converted into OPERA specific table information. It is necessary to set the FORMS90_input variable on the application server.  For example:

D:\micros\opera\import

Under the \import directory name, specify a sub-directory with the exact schema name and property ID for each property you work with. For instance, if you have a single schema named OPERA1 but work with two properties named FDH1 and FDH2, you would set up two directory paths as follows:

D:\micros\opera\import\OPERA1\FDH1
D:\micros\opera\import\OPERA1\FDH2

This will be the directory where, for example, a third-party Sales & Catering system will place the files that must be imported into OPERA. The Sales & Catering system will be responsible for setting the configuration location of these directories.
Export Module (FORMS90_output)(Receive)

With this module, information/data is written into the designated folder where it will be picked up by the third-party system. This directory is the same path as used by all export routines that are transmitted from OPERA. For example:

D:\micros\opera\export

Unlike the import directory, you do not need to specify the schema name and property IDs as these will be defined automatically when the exports are created.
Check Path Settings

Once the directories have been created, verify that the FORMS90_output and the FORMS90_input environment variables on the application server point to the export and import base of the directories defined in the previous step (subtract property ID and schema name to obtain import base). These should already match and no changes should be required. For example, the standard and recommended default settings are:

FORMS90_OUTPUT = D:\micros\opera\export
FORMS90_INPUT = D:\micros\opera\import
Sales & Catering Module Requirements

Sales & Catering has built a configuration program for property-specific customizations of the interface. All of these settings are made within the Sales & Catering software.

Receive Directory Name. The Sales & Catering interface programs periodically poll for files sent by OPERA in this directory (usually daily).

Send Directory Name. The directory that the Sales & Catering interface program creates for the ASCII transaction files to be transmitted to OPERA.

Batch Start Time. The time of day when Sales & Catering can resend any bookings that may have not been sent to OPERA.

Interface Status. Bookings with the following statuses can be transmitted to OPERA; Definite, Deposit Due, Verbal Definite, and Tentative. The property has the option of selecting one or all possible statuses.

Trace Log. This enables/disables Sales & Catering's interface tracking log.

Allow Run of House. For properties which do not use the Run of House room type, this feature forces the Sales & Catering users to select a room type prior to upgrading a booking's status.

Maximum Nights. A Sales & Catering booking can have a maximum booking span of 9999 nights. This option is used for OPERA systems that may have a limitation of less than 9999 nights.

Transmit Bookings Arriving Before X Days. The sales department may have group bookings blocked in Sales & Catering which arrive several years out. This option is designed to reduce the load on OPERA system.

Send Modifications. This option prevents any subsequent modifications to a booking being transmitted to OPERA. It was designed for front office managers who are not equipped with a Sales & Catering work station and who want to maintain control of room inventory through the reservations system.

Room Borrow. A complicated scheme used when the Sales & Catering interface programs process future pickup (rooming list) received from OPERA. If the pickup for a room type exceeds what had been previously blocked, the rooms blocked for the type is increased to meet the pickup. The difference in increase is then subtracted from other room types selected for the booking on that day.

Allow Block Increase. This option determines whether Sales & Catering's interface programs can increase a group's block based on the rooming list.

Room Type Cross Reference. This utility sets up a cross reference between the Sales & Catering room type names and OPERA room type names.

Blackout Time. A time interval in which the interface turns itself off. This is very useful when backing up the Sales & Catering database to tape. No Sales & Catering files will be open.

Printer Selection. An option to select which printer the Sales & Catering-generated interface reports will spool to. The printer can be local or any other printer defined on the network.
