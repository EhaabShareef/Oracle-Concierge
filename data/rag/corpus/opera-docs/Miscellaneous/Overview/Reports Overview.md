# Reports Overview

**Topic**: Miscellaneous
**Category**: Overview
**Source**: Miscellaneous\Overview\Reports Overview.md
**Generated**: 2025-10-09T10:55:22.184Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Miscellaneous

---

## Documentation Content

# Reports Overview

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/reports_reports.htm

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
Reports Overview

Reports are a valuable tool for managing, tracking, and analyzing OPERA data. To view OPERA reports, select Miscellaneous > Reports from the main menu. The Reports screen appears. (The screen also appears when you select the Print button from the Profile screen Options menu for company, travel agent, source, and contact type.)

At the Reports screen, you can:

Search for and access a report based on specific criteria
Fax or e-mail the report
Print the report
Select a file output format
Reports can be streamed directly from the print server for multiple purposes, including email, fax, client printing and direct printing. Refer to Stream Reporting for more details.

OPERA ships with a number of predefined standard reports, each containing a descriptive Report Name (e.g., Deposit Activity Report) in a REP format (e.g., deposit_activity). Both the Report Name and REP Name are displayed in a grid on the Reports screen for easy identification.

The DTCM_ARRIVAL and DTCM_REVENUE reports are available in the OPERA Runtimes directory and can be configured to provide details about arrivals for a specific business date and details about certain revenue statistics for a specific business date, respectively.

Users at individual properties (using PMS) and those at a central reservation office (using ORS) can change a sample report title and other details. If a title is changed, the new name appears in the Report Name column on the Reports screen.

Example of Reports Selection Screen (Non BI Publisher Reports)

Example of Reports Selection Screen (BI Publisher Reports)

Search Criteria

Property. Choose the property to select a report from. This feature is available when the OPP MHT2 license is active.

Report. Enter the report file (REP) name (e.g., creditcard_history, deposit_activity, etc.) or the report descriptive name (e.g., Credit History Report, Deposit Activity Report) to search for a specific report.

Application. Select the check boxes that correspond to the applications to locate reports. All licensed applications are selected by default. When you select the Print button from the Profile screen Options menu, the Application check boxes are not available; the application is automatically determined by the OPERA product with which you are working when you selected the Print option.

Report Group. Filter the search results by the report group (e.g., Accounts Receivable, Financial, Profiles, etc.) in which you are interested. All report groups are shown by default.

Note: When you select the Print button from the Profile screen Options menu, the Report Group filter is not available; the group is automatically determined by the type of profile from which you selected the Print option.

OK. When a report is highlighted and you select OK (or double click on the report name), an individual report options screen appears. From this screen you have an opportunity to select more display options, filters, and ranges for the selected report. You can preview the report and/or print hard copy in addition to faxing, e-mailing, and creating an output file.

When the OPR <version number> ORS license code is active: When a report is highlighted and you select OK (or double click on the report name), you have an opportunity to select a specific property or multiple properties from within the CRO for which you want the report. If only one property is assigned to the CRO, you are not presented with this option and the report automatically prints information for the single property. Additionally, a report options screen appears where you can select more display options, filters, and ranges for the selected report. You can preview the report and/or print hard copy in addition to faxing, e-mailing, and creating an output file.
Output Options

Each report offers you the option to fax or e-mail the report output to recipients, or to print the output to a file. Set up the generic output functionality here.

Fax/E-mail. (Permission Controlled by User) Select the appropriate file format. If you are e-mailing the report, the file is attached to an email message (e.g., as a PDF or HTML file. If you are faxing the report, the file is rendered in the selected format and the image is faxed. When faxing or e-mailing a report, you can select the recipient from existing profiles or create a new recipient. See Email/Fax Destination for details.

Note: When selecting the Fax/E-mail method for printing Banquet Event Orders the document attached to the email is renamed to the report name with the Block ID appended to it. For instance, in the case of a BEO named 'BEO 1 Column', the output is renamed as 'BEO 1 Column - 795547.pdf'.

File Format. (Permission Controlled by User) Defines the format to be used when previewing the report or when printing the report to file: HTML, PDF, RTF, Delimited, Delimited Data, XML, or Spreadsheet. The default format is set to PDF. If you select Delimited or Delimited Data, you are prompted to select the field delimiter character you want to use (e.g., comma, tab).

Notes: In general when creating a report as XML, the XML file reflects the DATA model of the report. In other words the data in the XML file is the result of all the report queries. It does not necessarily reflect the LAYOUT model of the report. There are often elements in the XML that are not visible in the PDF version of the report.

It is recommended to only use Delimited and Delimited Data file formats for Simple Reports. Delimited and Delimited Data file formats should not be used for reports that have Group By's or other elaborate output formatting. By using Delimited and Delimited Data on reports that have elaborate outputs, this could cause duplication of rows or prevent rows from displaying. Also, there is the possibility that a report may hang when generated for a large amount of data when using Delimited and Delimited Data as an output type.

For BI Publisher reports, this is the format to be used when previewing the report or when printing the report to file. The default format is set up in Configuration > Setup > Report Setup > Reports. You can change the file format to your current needs. The options are: HTML, PDF, RTF, XML. EXCEL is also an option for some BI Publisher reports, such as rep_meal_type_forecast_bi, rep_catering_progress_bi, rep_room_rev_cat_pace_bi, rep_mgr_progress_bi, and rep_month_end_details_bi. On the BI Publisher report parameter screen, Preview opens the report in the associated program of the selected format, such as RTF in MS Word or EXCEL in MS EXCEL.

Copies. Enter the number of copies for printed reports. By default, the number of copies specified in the Report Setup appears here. The minimum number of copies is 1. You can change the number of copies before printing the report.

Current Printer. Select the down arrow to choose the printer for printed reports. The Available Printers screen appears. By default, the reports printer that was set up for the current workstation in Configuration > Setup > Workstations > Print Tasks appears here. Select another printer from the drop down list, if desired.

In a single property environment, the LOV lists all printers for the logged in property as well as any printers without a property defined. The printer is identified in the Available Printers screen with the Printer Name and Description.
In a multi-property environment, the LOV lists all printers for the properties the logged in user has access to. This also includes any printers without a property defined. The printer is identified in the Available Printers screen with the Printer Name, Description, and Property associated with it.
History. When the General > Report Scheduler application function is set to Y, this option takes you to the reports component of the Report Scheduler screen. When you select the History button from the Reports screen, the Reports Scheduler displays the history details of the highlighted report on the Reports screen. For more details on viewing report history, see Reports Scheduler.
Currency Exchange and Reports

Note: When printing and displaying currency information in reports, currency-related fields will, in general, display up to 16 characters (including commas, periods or other punctuation). The 16-character space made available for currency information in PMS report layouts is based on the use of the Arial Unicode MS font and report generation in PDF format (and not HTML, text, etc.). Use of the Arial Unicode MS font, which is provided with OPERA installations, can be changed by the property via app server settings; doing so may modify the number of characters supported by currency fields.
Reports in Local Currency

When running a report in the currency configured for the property, if the reservation/block are in the configured currency, then this is the currency that is displayed on the report. But if the reservation/block is in a foreign currency, the foreign revenue is converted based on the current date, the fixed rate at check-in, the fixed rate when the reservation is created, or the fixed rate when the block is created. The following is an example that shows the functionality in more detail:
The following elements are considered:
Currency Code
Exchange Rate Flag and Exchange Date
Current Date - Exchange Date remains blank.
Fixed at Check In - Exchange date remains blank until the reservation is checked in which the exchange date is updated with the check in date.
Fixed at Reservation - Exchange date is the reservation creation date.
Fixed at Block - Exchange date is the block creation date.
Revenue Amounts in Foreign Currency
Exchange Date

1. If it is Fixed at Reservation or Fixed at Block then the revenue amounts are in the local currency if the exchange date is less than the current business date. If the exchange date is the current business date, then the foreign currency amounts are converted to the local currency.
2. If it is the Current Date, the foreign currency amounts are converted to the local currency using the current business date as the exchange date.
3. If it is Fixed at Check In and the guest is checked in, then Option 1 above is used. If it is Fixed at Check In and the guest is not checked in, then Option 2 is used.
Reports in Foreign Currency

When running a report in a foreign currency, if the reservation/block is in the local currency, it is converted into the local currency. But if the reservation/block are in the same foreign currency as the report, then no conversion is necessary. And, if the reservation/block is in a different foreign currency than the report is, then the reservation/block currency is converted based on the current date, the fixed rate at check- in, the fixed rate when the reservation is created, or the fixed rate when the block is created. The following is an example that shows the functionality in more detail:
The following elements are considered:
Currency Code
Exchange Rate Flag and Exchange Date
Current Date - Exchange Date remains blank.
Fixed at Check In - Exchange date remains blank until the reservation is checked in which the exchange date are updated with the check in date.
Fixed at Reservation - Exchange date is the reservation creation date.
Fixed at Block - Exchange date is the block creation date.
Revenue Amounts in Foreign Currency
Exchange Date

1. If the currency code of the reservation is the same as the one for the report, the foreign currency amounts are taken.
2. If the currency code of the reservation is in the local currency, then the currency is converted to the report currency using the exchange rate of each individual reservation date.
3. If the reservation is in a different foreign currency than the report currency, then the revenue amounts are directly converted into the report currency using the exchange date.

Using Report Parameters

OPERA stores the record-selection criteria with a report. Each time you run the report, OPERA retrieves the selected set of data records. You can select different records to run your report by specifying a new value, or run a report with all of the data records in the data source. Reports associated with a Report Form display no parameter information.

Parameter Label. Database field name, or a placeholder for data that might change in a report.

Default Value. Alpha or numeric data filter.

Current Value. Same value as the default value prior to entering a new value. This field reflects the changed value when different from the default value.

New Value. Enter a new value other than the one displayed in the default value field. If you change existing text or values, the field changes to reflect the new data. To select all of the data records in the data source, make sure this field is empty and press OK. The highlighted parameter changes background color indicating a new value has been entered.

Note: After you load the new value, records associated with that value are available to the report only during this preview or print session. When you're finished running the report, the report parameters are returned to the default values.

Default. Accept the original parameter settings for this report.
Editing a Report

Pressing Tab, Shift + Tab or the Up and Down arrows to move through the Reports list, select a report with parameter labels.

Double-click a parameter label to display the Edit Parameters dialog.

Enter a new value other than the one displayed in the default value field. If you change existing text or values, the default value field changes to reflect the new data.

To select all of the data records in the data source, make sure this field is empty and press OK.

After you load the new value, records associated with that value are available to the report only during this preview or print session.

When you're finished running the report, the report parameters are returned to the default values.
Right-Clicking to Shortcut Menu

Many OPERA reports may require you to enter certain values or parameters with which it then performs its ORStions. You can edit parameter labels and default values for reports to run the report for all records, or for select records using two different methods. Reports associated with a Report Form display no parameter information.

Select a report containing parameter labels and default values, select the parameter label and/or default value you want to edit, and double-click on this field to display the Edit Parameters dialog, or right-click on this field to display a shortcut menu. The shortcut menu that appears displays the available commands for the selected form.
Shortcut Menu Command Help

Edit Parameters. Displays the Edit Parameters dialog. Here you can change the entry in the Default Value field by entering a different value, or clearing the field. Clearing the field lets you run the report for all matching records.

Default Value. To change the default value, clear the field by backspacing and entering a different value. The selection bar color changes to indicate a different value has been specified.

Parameter Name. Displays an information dialog box specifying the parameter name; for example, the parameter name is 'P_Trxdate.' Click the OK button to clear the dialog box. This information is useful if you are customizing this report.

Parameter Data Type. Displays an information dialog box specifying the parameter data type; for example, the data type of the parameter 'p_trxdate' is 'VARCHAR2.' This information is useful if you are customizing this report.

Report Logos

You can add your property logos to your reports. This step requires you to create a picture or drawing stored as a .gif file (a file with a .GIF extension) in the directory (\runtimes) where all OPERA images are stored. Graphics can be simple drawings or elaborate scanned photographs. If (your organization is a multi-chain property, and the logo is different for each of your properties, create a logo image file for each property. The logo file should be available in the directory where images are stored, and the file name must be the same name as your Property Code.

For example, if your property is The Inn Of Old Naples, and your property code is TION, the logo file you create should also be named: TION.GIF
Logo Rules

To use logo graphics files for your reports, keep the following rules in mind:

Store the image files in the OPERA image directory so that reports run properly.
Names of image files should contain no spaces.
Maximum height and width for image files should be 1.25 inches (height) X 2 inches (length).
If you don't want logos for your reports, you need to create a non-logo image file.
Creating a Logo Image File

If you haven't already scanned your property logo file, or used another graphic application to create one, you can use the Paint applet distributed with Windows.

Open the Windows Paint applet by selecting from the Windows Start button Programs > Accessories > Paint.
From the Paint menu bar, select Image > Attributes to display this screen.
For Width and Height, enter 2 (width) and 1.25 (height). These are the maximum dimension values. You can also enter lesser values.
For Units, select the Inches option button.
For Colors, accept the default Colors option button.
Select OK. The empty frame displays in the upper left corner of the Paint canvas.
Use the Paint applet features to design your own logo.
From the Paint menu bar, select File > Save.
Point to the OPERA images directory and assign a File name that matches your Property Code.
From the Paint menu bar, select File > Exit.
When you View or Print Reports the left corner of the upper margin display your logo.
Creating a Non-Logo Image
Open the Windows Paint applet by selecting from the Windows Start button Programs > Accessories > Paint.
From the Paint menu bar, select Image > Attributes to display this screen.
For Width and Height, enter 1.
For Units, select the Pels (pixels) option button.
For Colors, accept the default Colors option button.
Select OK. The microscopic frame displays in the upper left corner of the Paint canvas.
From the Paint menu bar, select File > Save.
Point to the OPERA images directory and assign a File name that matches your Property Code.
From the Paint menu bar, select File > Exit.
When you View or Print Reports the left corner of the upper margin display no logo.Printing or Displaying Reports

When you select one of the Reports groups, the left side of the screen displays a list containing the available reports for that Report group. In this menu you can move the cursor up and down to find the desired report (they are listed alphabetically). When you have found the report you require you can print a report, preview, and then save it. Reports associated with a Report Form provide the page orientation option and now have the ability to print in portrait, landscape, or default (originally configured) mode. Report filenames are displayed in the report caption for each report view in Online Help. Report filenames also appear at the bottom right side of the printed report.

Preview. Display a report on the screen without printing it. The report appears in the selected format. The report is formatted and sent to the printer. Depending on the report, the messages Preparing data, Searching, and/or Printing may appear on the screen. If the system does not find data corresponding to the search criteria, then No records found appears. Before a report is printed, OPERA asks you how many copies you want to have. The default is 1.

File. If RTF is the selected file format for the report, you can store a report in a file so that you can access the report later. Click the down arrow next to this field and type a file name. The file has an automatic extension of .PRN. Click Save. If any other format is selected, the report first opens in the Microsoft Internet Explorer window in the selected format and only then can be saved. The printing of the report is possible with the reports system or at the level of the operating system.
Printing a Report

Select the desired option button category in the Sections area: Guests in House, Reservations, Profile, Financial, End of Day Routine, Statistic, Shift Report, System Configuration, or Special.

Or enter a partial report name in the Search field. The reports associated with this report category display in the Reports area.
In the Reports area, move to the group that contains the report you want to print, and select (highlight) this report.
In the Output Device Group area, select Printer, Screen, or File as your destination target.
Select the number of copies to print if you are printing a hard copy of the report.
Select Print to run the report.
Note: To print specific records, enter the values for parameters such as date range, group name, transaction, cashier number or other information defined by the selected report if required. To print a report for all records, ignore or delete the default information from the parameters fields. Select OK to print the report.
Sending Reports to a Fax Number

You have the option to send reports by fax as well as being able to print reports to a printer, file, or screen. If you decide to fax the report, select the Fax check box (space bar or right-click). The Print option is now replaced by the Send option, and the Enter fax number dialog displays.

Enter the target fax number in the Fax Number field. Once you enter the Fax number, the final report is sent to a fax queue. The designated Fax gateway then processes the job from the fax queue.

Report Name. The filename for the report you have selected to fax is automatically displayed.

Destination. The target destination type for this report output is Fax. Other options can be selected from the Edit function in Reports System Configuration after selecting Setup from the Run Reports dialog.

See Also

Using Report Parameters

OPERA stores the record-selection criteria with a report. Each time you run the report, OPERA retrieves the selected set of data records. You can select different records to run your report by specifying a new value, or run a report with all of the data records in the data source. Reports associated with a Report Form will display no parameter information.

Parameter Label. Database field name, or a placeholder for data that might change in a report.

Default Value. Alpha or numeric data filter.

Current Value. Same value as the default value prior to entering a new value. This field reflects the changed value when different from the default value.

New Value. Enter a new value other than the one displayed in the default value field. If you change existing text or values, the field changes to reflect the new data. To select all of the data records in the data source, make sure this field is empty and press OK.

The highlighted parameter changes background color indicating a new value has been entered.

Note: After you load the new value, records associated with that value are available to the report only during this preview or print session. When you're finished running the report, the report parameters are returned to the default values.

Default. Accept the original parameter settings for this report.

OK. Confirm a new value.

Cancel. Withdraw from making changes to the default value.
Editing a Report

Pressing Tab, Shift + Tab or the Up and Down arrows to move through the Reports list, select a report with parameter labels.

Double-click a parameter label to display the Edit Parameters dialog.

Enter a new value other than the one displayed in the default value field. If you change existing text or values, the default value field changes to reflect the new data.

To select all of the data records in the data source, make sure this field is empty and press OK.

After you load the new value, records associated with that value are available to the report only during this preview or print session.

When you're finished running the report, the report parameters are returned to the default values.

Right-Clicking to Shortcut Menu

Many OPERA reports may require you to enter certain values or parameters for the report to process the data. You can edit parameter labels and default values for reports to run the report for all records, or for select records using two different methods. Reports associated with a Report Form display no parameter information.

Select a report containing parameter labels and default values, select the parameter label and/or default value you want to edit, and double- click on this field to display the Edit Parameters dialog.
Or, right-click on this field to display a shortcut menu. The shortcut menu that appears displays the available commands for the selected form.Shortcut Menu Command Help

Edit Parameters. Displays the Edit Parameters dialog. Here you can change the entry in the Default Value field by entering a different value, or clearing the field. Clearing the field lets you run the report for all matching records.

Default Value. To change the default value, clear the field by backspacing and entering a different value. The selection bar color changes to indicate a different value has been specified.

Parameter Name. Displays an information dialog box specifying the parameter name; for example, The parameter name is 'P_Trxdate.' Click the OK button to clear the dialog box. This information is useful if you will be customizing this report.

Parameter Data Type. Displays an information dialog box specifying the parameter data type; for example, The data type of the parameter 'p_trxdate' is 'VARCHAR2.' This information is useful if you will be customizing this report.

Report Logos

You can add your property logos to your reports. This step requires you to create a picture or drawing stored as a bitmap file (a file with a .BMP extension) in the directory where all OPERA images are stored. Bitmaps can be simple drawings or elaborate scanned photographs. If (your organization is a multi-chain property, and the logo is different for each of your properties, create a logo graphic file for each property. The logo file should be available in the directory where images are stored, and the file name must be the same name as your Property Code.

For example, if your property is The Inn Of Naples, and your property code is TION, the logo file you create should also be named: TION.BMP
Logo Rules

To use logo graphics files for your reports, keep the following rules in mind:

Store the bitmap files in the OPERA image directory so that reports will run properly.
Names of bitmap files should contain no spaces.
Maximum height and width for bitmap files should be 1.25 inches (height) X 2 inches (length).
If you don't want logos for your reports, you will need to create a non-logo bitmap file.
Creating a Logo Image File

If you haven't already scanned your property logo file, or used another graphic application to create one, you can use the Paint applet distributed with Windows.

Open the Windows Paint applet by selecting from the Windows Start button Programs>Accessories>Paint.

From the Paint menu bar, select Image>Attributes to display this screen.

For Width and Height, enter 2 (width) and 1.25 (height). These are the maximum dimension values. You can also enter lesser values.

For Units, select the Inches option button.

For Colors, accept the default Colors option button.

Select OK. The empty frame displays in the upper left corner of the Paint canvas.

Use the Paint applet features to design your own logo.

From the Paint menu bar, select File>Save.

Point to the OPERA images directory and assign a File name that matches your Property Code.

From the Paint menu bar, select File>Exit.

When you View or Print Reports the left corner of the upper margin will display your logo.

Customizable Reports
Creating a Non-Logo Image

Open the Windows Paint applet by selecting from the Windows Start button Programs>Accessories>Paint.

From the Paint menu bar, select Image>Attributes to display this screen.

For Width and Height, enter 1.

For Units, select the Pels (pixels) option button.

For Colors, accept the default Colors option button.

Select OK. The microscopic frame displays in the upper left corner of the Paint canvas.

From the Paint menu bar, select File>Save.

Point to the OPERA images directory and assign a File name that matches your Property Code.

From the Paint menu bar, select File>Exit.

When you View or Print Reports the left corner of the upper margin will display no logo.

Sending Reports to a Fax Number

You have the option to send reports by fax as well as being able to print reports to a printer, file, or screen. If you decide to fax the report, select the Fax checkbox (spacebar or click). The Print option is now replaced by the Send option, and the Enter fax number dialog displays.

Enter the target fax number in the Fax Number field. Once you enter the Fax number, the final report is sent to a fax queue. The designated Fax gateway will then process the job from the fax queue.

Report Name. The filename for the report you have selected to fax is automatically displayed.

Destination. The target destination type for this report output is Fax. Other options can be selected from the Edit function in Reports System Configuration after selecting Setup from the Run Reports dialog.

Fax Number. Enter the fax number for the destination receiving the selected report.

Create a User Defined Report
Email/Fax Destination

Also In This Section

Property Management System Reports Group
ORS/OCIS Reports Group
Sales & Catering Reports Group
Utilities Reports Group
Other Related Reports Group
