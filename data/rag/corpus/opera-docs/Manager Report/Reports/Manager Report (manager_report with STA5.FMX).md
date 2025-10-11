# Manager Report (manager report with STA5.FMX)

**Topic**: Manager Report
**Category**: Reports
**Source**: Manager Report\Reports\Manager Report (manager_report with STA5.FMX).md
**Generated**: 2025-10-09T10:55:21.478Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Manager Report

---

## Documentation Content

# Manager Report (manager_report with STA5.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/manager_report_help.htm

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
Manager Report (manager_report with STA5.FMX)

The Manager Report allows a user to configure the report with the information that the property wants to see. The statistics will help in determining trends and profits, providing a basis for future planning. The Manager’s Report has been set up within the Edit Text Files option as a Night Audit Report and/or within a Report Group. Users can use the standard Manager’s Report or will have the option to create the ideal report that will meet everyone’s needs in the hotel. If the GENERAL > MULTI CURRENCY application parameter is activated, it is possible to select the appropriate currency code from the list of values displayed when clicking on the down arrow next to the Currency Code field.

How Statistics work and the attributes are stored:

The application will take the last position of the charges prior to the End of Day running UNLESS the charges are currently owned by a PM room, then application looks at the last regular room ownership.
Any movements after running of the End of Day will have the charges "frozen" at the time the End of Day was run.
Profile ownership is determined again by the End of Day for movements affecting Country, Nationality or Profile Statistics.  Reservation attributes are always frozen and never readjusted after End of Day.  These include room class, market code, source code, rate code, and channel.Multi Property Reporting

When generating the manager_report, multi property functionality is implemented when the OPP_MHT2 Multi-Property Cross Reservations add-on license is activated for the users’ default login property.

A Property LOV will appear on the attached STA5.FMX. The properties displayed in the LOV will only be those designated as Alternates for the Users Default Property (defined in Property Details > Alternates). OPERA will then conduct a check on the permission of PRINT REPORTS.  Additionally, if the report is configured as “Protected” in the login property, a second check for the permission PROTECTED REPORTS will be done. If the Room Class parameter is not activated for the Default Property, a check will be conducted to determine if the Room Class parameter is activated for any of the alternate properties that are selected. If any of the selected properties have the Room Class functionality activated, the Room Class filter will display on the FMX. The Manager Report cannot be printed for fiscal period reporting if selected to print for multiple properties. The fiscal option button will be grayed out once more than one property is selected in the Property LOV.

The report output will be exactly the same as if running from a single property (i.e., if properties ABC, DEF, and GHI are selected, the output will be a report for ABC, a report for DEF, and a report for GHI). OPERA will then print an extra page at the end of the reports that will display the GRAND TOTALS of all selected properties. If each property does not have the same criteria, the totals from the property report will just carry over to the GRAND TOTALS page, i.e., if property ABC is the only one with Room Class TOWER, then the GRAND TOTALS page will display for Room Class TOWER with the same figures as the property itself.

By default, the Manager Report is attached to the Night Audit Reports Group. OPERA will not display the multi property LOV as an option on the attached RES5.FMX. If the user would like to print the Manager_Report for multi properties, they will need to attach the Manager_Report to another Report Group. Only then will OPERA display the Multi Property LOV on the RES5.FMX.
Selection Criteria
Property

Property. This field is visible when the OPP_MHOT Multi-property PMS add-on license is active. Select the down arrow to choose the property to see the Manager's Report statistics.  

Note: The Property LOV is not available when adding the Manager's Report to the End of Day Reports. The report can only be run for the login property during the End of Day sequence.
Report Period

Calendar or Fiscal - (Available when the CASHIERING > PERIOD DEFINITION application function is set to Y.) Select the option button that corresponds to the type of report period you want to apply to this report. You may choose a Calendar period (month, week, or month to date) or a Fiscal period (which you have defined for your property's use).  (Fiscal periods are configured using Configuration > Cashiering > Period Definition > Period.)  Whether you select a Calendar or Fiscal period type will determine your other Report Period options, and your Date Range options.

If you selected Calendar, choose whether you want to report on a specific calendar Month, Week, or on the current Month to Date.
If you selected Fiscal, choose whether you want to report on a specific Period, Week within the fiscal year, or on the current Period to Date.
For Calendar/Month reporting, additional fields allow you to select the calendar year and the month.
For Calendar/Week reporting, additional fields allow you to select the calendar year and the week.
For Fiscal/Month reporting, additional fields allow you to select the fiscal year and the month.
For Fiscal/Week reporting, additional fields allow you to select the fiscal year and the week.
For Month/Period-to-Date reporting, an additional field allows you to select the Date.Date Range

Date Range. When you have selected the Report Period, the appropriate Date Range options appear. For example, if you select Calendar and Month as the Report Period, Date Range fields appear allowing you to choose the calendar year and the month you want to report on. Or, if you select Fiscal and Period, Date Range fields appear allowing you to choose the fiscal year and the fiscal period you want to report on. The current date determines the default Date Range field entries, but you may make changes prior to running the report.
Filter

Room Class. (Available when the GENERAL > ROOM CLASS application function is set to Y.) Select the down arrow to choose specific room classes to report. The default is all room classes. If a room class has been deleted and the statistical information for the deleted room class still exists, this information will still display on the Manager Report when running it for a past date. AR payments will be assigned to the default AR room class set by the AR > DEFAULT ROOM CLASS application setting. In the event no default AR room class is specified, the report room class for AR payments will be the first room class that was created.

Print by Room Class. (Available when the GENERAL > ROOM CLASS application function is set to Y.) Select this check box to have report statistics grouped by room class. Statistics for each room class will begin on a new report page. A total page will show aggregated statistics for all selected room classes.

Currency Code. (Available when the GENERAL > MULTI-CURRENCY application function is set to Y.) Select the down arrow to choose the currency to see revenue amounts reported. The default is the property's base currency.

In a multi-property environment with currency conversions, the report will use the exchange rates configured in the initiating property. If an exchange rate for a requested currency does not exist in the initiating property, all revenue amounts will be displayed as 0.00. If any of the properties are on a base currency that is different from the base currency of the initiating property, the report will convert the revenues from the other properties to the currency of the initiating property, or into the currency requested for the report, using the exchange rates configured in the initiating property. Again, if such an exchange rate is not configured in the initiating property these revenue amounts will be displayed as 0.00.

The exchange rate for the report is as follows:

If the report is run for the Month (or Fiscal Period) - The exchange rate used is the exchange rate for the first day of the month (or period).
If the report is run for the Week - The exchange rate used is the exchange rate for the first day of the week.
If the report is run for the Month-to-Date (or Fiscal-Period-to-Date) - The exchange rate used is the exchange rate for the date selected in the Date field.Include

Tax. Select this check box to include tax amounts in revenue statistics. The default is to not include taxes.

Last Year. Select this check box to include information from the calendar or fiscal year prior to the selected year, as appropriate, for comparison. For example, if you had selected fiscal period 2 from the year 2005 in the Date Range fields, the report will also show statistics for fiscal period 2 from the year 2004 alongside the corresponding 2005 statistics. The default is to not include last year's statistics.

Forecast. Only displayed when the Month to Date Report Period filter is selected and the Date Range is the current business date minus 1, selecting this check box displays a Activity Forecast Snapshot at the end of the report however many days have been defined in the No. of Days field, using the Date Range filter as the begin/start date. The Forecast Snapshot will display forecast data with a default of 5 days and for a maximum of 31 days from the defined start date in columns for the following items, which will be hard coded. Information included in this section includes the following:

Day. +1 through +5 of Reported Business day Day of the Week.
Date. +1 through +5 of the reported Calendar Date.
Arr. Rooms. Total number of scheduled arrival rooms for the date.
Dep. Rooms. Total number of scheduled departure rooms for the date.
Total Occ. Total number of rooms occupied for the date.
Occ. %. Occupancy percentage (Rooms Occupied/Total Number of Rooms in Hotel x 100).
Adl. & Chl. Total number of Adults and Children for the date.
Average Room Rate. Average rate per room (Room Revenue/Number of Rooms).
Room Revenue. Total amount of room revenue. If the Tax check box is selected, then this amount will include the room revenue taxes.
Total Revenue. Total amount of room revenue, F&B revenue, and other revenue. If the Tax check box is selected, then this amount will include the tax amount.
No. of Days. Displayed when the Forecast check box is selected, the number entered in this field determines the number of days displayed in the Forecast Snapshot section. The default value for the field is 5, but can have a maximum of 31 days entered.

Owners. Available when the OPV_<version number> Opera Vacation Ownership license is active and is selected by default, this check box will include Owner room details and revenue in the report.

Auth Users. Available when the OPV_<version number> Opera Vacation Ownership license is active and is selected by default, this check box will include Authorized User room details and revenue in the report.

Once you have chosen your report parameters, select Preview, Print, or save the report to a File.
Report Field Descriptions

Select the following link to see the calculations used to arrive at the values shown on the Manager's Report:

Manager Report Item Descriptions Table
Shares and Complimentary Room Statistics

The ability for sharing reservations to have different rate codes can result in seeming discrepancies in complimentary reservation statistics as shown in reports such as the Guest In-house/Comp report and the Manager Report. In a share, one reservation can have a complimentary rate code, another might have a RACK rate code, while yet another sharer's reservation might have no rate code assigned. OPERA correctly does not calculate the shared room as complimentary when not all sharing reservations have a complimentary rate code.

For example, assume the following reservations are sharing room 101:

Name

Rate Code

Amount

Jones

COMP

0.00

Peters

RACK

150.00

Smith

no rate code assigned

140.00

The Guest In-house/Comp report will show 1 complimentary reservation, while the Manager report will not list room 101 as a complimentary room since all reservations sharing the room are not complimentary.

For share reservations that have staggered arrival dates, when the first reservation of the share checks in, then the Arrival Rooms for Tomorrow would display a 0 as the share reservation now has a status of Checked In.
Report Output

The report output may include the following:

UDF % Rooms Occupied Plus Day Use
% Rooms Occupied plus Day Use
Rooms Occupied
Total Rooms in Hotel minus OOO Rooms
UDF Rooms Occupied
Available Rooms minus OOO Rooms
UDF Rooms Occupied minus Comp and House Use
UDF Rooms Occupied minus House Use
Total Rooms in Hotel
UDF Rooms Occupied minus Comp
Available Rooms
UDF % Rooms Occupied
Complimentary Rooms
Out of Order Rooms
UDF ADR (Distributed) minus Comp
UDF ADR (Distributed) minus House
House Use Rooms
Rooms Occupied minus Comp and House Use
Rooms Occupied minus House Use
ADR (Distributed) minus Comp
ADR (Distributed) minus House
Rooms Occupied minus Comp
ADR (Distributed) minus Comp and House
Day Use Rooms
In-House Adults
In-House Children
Total In-House Persons
Individual Persons In-House
Block Persons In-House
Member Persons In-House
Walk-in Persons
Individual Rooms In-House
% Rooms Occupied minus Comp, House and OOO
Block Rooms In-House
Source Rooms In-House
Company Rooms In-House
% Rooms Occupied minus Comp and OOO
% Rooms Occupied minus House and OOO
VIP Persons In-House
Group Rooms In-House
% Rooms Occupied minus OOO
Blocks In-House
Birthdays In-House
% Rooms Occupied
% Rooms Occupied minus Comp and House
% Rooms Occupied minus Comp
% Rooms Occupied minus House
Arrival Rooms
Arrival Persons
Deducted Arrivals
Non-Deducted Arrivals
Travel Agent Rooms In-House
Walk-in Rooms
Extended Departure Rooms
Extended Departure Persons
Extended Stay Rooms Occupied. The total amounts of rooms for reservations longer than 4 nights or starting from Tier2.
Extended Stay % Rooms Occupied. Extended Stay (over 4 nights or starting from Tier2) number of rooms divided by the total number of total available rooms.
Extended Stay ADR. Extended Stay (over 4 nights or starting from Tier2) Revenue divided by the Extended Stay Occupied Rooms.
Extended Stay ADR (Distributed). Room revenue (distributed) from extended stay reservations, divided by the amount of occupied rooms with extended stay.
Extended Stay RevPar. Extended Stay (over 4 nights or starting from Tier2) Revenue divided by the total number of Available Rooms.
Departure Rooms
Departure Persons
Early Departure Rooms
Early Departure Persons
Individual Departure Rooms
Individual Departure Persons
Individual Member Departure Rooms
Individual Member Departure Persons
% Individual Member Departures
Member Departure Rooms
Member Departure Persons
% Member Departures
No Show Rooms
No Show Persons
Cancelled Reservations for Today
Late Reservation Cancellations for Today
Reservations Made Today
Reservation Cancellations made Today
Room Nights Reserved Today
Turnaways
Today's Demand
Clean Rooms
Dirty Rooms
Doubles As Singles
% Beds Occupied
ADR
ADR minus Comp
ADR minus House
ADR minus Comp and House
Average Person Rate
Average Persons per Block Rooms
Average Revenue per Block Rooms
Average Room Revenue per Block Rooms
Room Revenue
Food And Beverage Revenue
Other Revenue
Total Revenue
Block Revenue
Block Room Revenue
Individual Revenue
Individual Room Revenue
Member Revenue
Member Room Revenue
Total Revenue per Person
Payment
Maximum Revenue
Maximum Revenue for Rooms Occupied
Maximum Revenue %
Maximum Revenue % per Rooms Occupied
Arrival Rooms for Tomorrow
Arrival Persons for Tomorrow
Departure Rooms for Tomorrow
Departure Persons for Tomorrow
% Rooms Occupied for Tomorrow
% Multiple Occupancy
% Rooms Occupied for the Next 7 Days
Revenue per Available Room minus OOO
Revenue per Available Room
Company Room Revenue
Projected % Rooms Occupied for current Month
Projected % Rooms Occupied for current Year
ADR plus Day Use
