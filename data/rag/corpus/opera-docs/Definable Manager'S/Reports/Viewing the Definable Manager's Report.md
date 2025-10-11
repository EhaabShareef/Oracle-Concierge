# Viewing the Definable Manager's Report

**Topic**: Definable Manager'S
**Category**: Reports
**Source**: Definable Manager'S\Reports\Viewing the Definable Manager's Report.md
**Generated**: 2025-10-09T10:55:18.041Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Definable Manager'S

---

## Documentation Content

# Viewing the Definable Manager's Report

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/viewing_the_definable_managers_report.htm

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
Viewing the Definable Manager's Report

As you include and exclude statistical items, make changes to the display sequence of items in the report, and change the report format, you may want to see how the report will look. To inspect the report, select the View Report button. The Statistics screen appears.

Note: To configure the Manager's Report parameters for the End of Day Sequence, use Configuration > Setup > End of Day Sequence > Reports.

The following parameters are available when you manually run the Manager's Report.

Property. This field is visible when the OPP MHOT Multi-property PMS add-on license is active. Select the down arrow to choose the property to see the Manager's Report statistics.  

Note: The Property LOV is not available when adding the Manager's Report to the End of Day Reports. The report can only be run for the login property during the End of Day sequence.

Report Period

Calendar or Fiscal - (Available when the Cashiering > Period Definition application function is set to Y.) Select the option button that corresponds to the type of report period you want to apply to this report. You can choose a Calendar period (month, week, or month to date) or a Fiscal period (which you have defined for your property's use).  (Fiscal periods are configured using System Configuration > Cashiering > Period Definition > Period.)  Whether you select a Calendar or Fiscal period type will determine your other Report Period options, and your Date Range options.
If you selected Calendar, choose whether you want to report on a specific calendar Month, Week, or on the current Month to Date.
If you selected Fiscal, choose whether you want to report on a specific Period, Week within the fiscal year, or on the current Period to Date.
Date Range

Date Range. When you have selected the Report Period, the appropriate Date Range options appear. For example, if you select Calendar and Month as the Report Period, Date Range fields appear allowing you to choose the calendar year and the month you want to report on. Or, if you select Fiscal and Period, Date Range fields appear allowing you to choose the fiscal year and the fiscal period you want to report on. The current date determines the default Date Range field entries, but you can make changes prior to running the report.

Filter

Room Class. (Available when the General > Room Class application function is set to Y.) Select the down arrow to choose specific room classes to report. The default is all room classes.

Print by Room Class. (Available when the General > Room Class application function is set to Y.) Select this check box to have report statistics grouped by room class. Statistics for each room class will begin on a new report page. A total page will show aggregated statistics for all selected room classes.

Currency Code. (Available when the General > Multi-Currency application function is set to Y.) Select the down arrow to choose the currency to see revenue amounts reported. The default is the property's base currency.

Include

Tax. select this check box to include tax amounts in revenue statistics. The default is to not include taxes.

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

Once you have chosen your report parameters, select  Preview, Print, or save the report to a File.

View sample Report

Copying Items to Other Properties

Copy. This option is available when the OPP MHOT Multi-Property PMS license is active. Use it to copy an item from this property's Manager's Report setup to another property. Choose the items to copy by marking them in the X column. Then select Copy. The multi-select Property LOV allows you to choose properties to copy the items to. When items are copied, OPERA retains their current configuration settings.
Calculated Values

Select the following link to see the calculations used to arrive at the values shown on the Manager's Report:

Manager Report Item Descriptions Table

See Also

Definable Manager's Report
