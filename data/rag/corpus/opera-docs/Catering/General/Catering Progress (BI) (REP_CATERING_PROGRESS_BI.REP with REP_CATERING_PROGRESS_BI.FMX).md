# Catering Progress (BI) (REP CATERING PROGRESS BI.REP with REP CATERING PROGRESS BI.FMX)

**Topic**: Catering
**Category**: General
**Source**: Catering\General\Catering Progress (BI) (REP_CATERING_PROGRESS_BI.REP with REP_CATERING_PROGRESS_BI.FMX).md
**Generated**: 2025-10-09T10:55:15.890Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Catering

---

## Documentation Content

# Catering Progress (BI) (REP_CATERING_PROGRESS_BI.REP with  REP_CATERING_PROGRESS_BI.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/rep_catering_progress_bi_help.htm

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
Catering Progress (BI) (REP_CATERING_PROGRESS_BI.REP with  REP_CATERING_PROGRESS_BI.FMX)

The Catering Progress (BI) report displays catering production or forecast grouped by Month, Meal Type, Event Type, or Market Segment with a comparison to the OBI Budgeted Covers and Revenue with an additional comparison to the figures for Same Time Last Year, Last Month, Last Week, or Yesterday.

This report operates without a defined credit status so when is generated as a production report, it will only ever report on the last status an event is on during the requested production period. For example, if the report is generated for production period June 2003 and the event turned to DEF on June 02, 2003 with 100.00 food revenue and turned ACT on June 10, 2003, the 100.00 food revenue will only appear in the column for status ACT because that was the LAST status this event was on in the requested production period. This is important to note when comparing this report to other catering production reports like rep_catering_summary, which operates with a credit status and would therefore report the revenue twice: once in the defined credit status of (commonly DEF) and once in the last status (in this example, ACT).
Prerequisites

This report can only be configured in a property with an active OPERA Sales and Catering or SFA license.
This report requires that the user be granted the Event > EVENT PRINT permission in the selected property to run the report.
This report is a BI Publisher report. We do not recommend customizing it.
Report Name = Catering Progress (BI)
File Name = rep_catering_progress_bi.rtf
Form to run = rep_catering_progress_bi.fmx
Data Template = rep_catering_progress_bi.odtSelection Criteria

Production Period

Each change to Event Revenue or Status is recorded in production change logs. When dates are entered in the Production From and Production To Date fields, those dates are used as filters when querying those logs. To illustrate, an event that gets created on status TEN in April 2003 with a start date in October 2003 turns to DEF in June 2003. In this scenario there would be two entries in the status change log for this event: one for the creation of the event on status TEN in APRIL 2003 and one for the status change to DEF in June 2003. If revenue is added to the DEF event in July 2003, another change log entry will be written to record that revenue. Because the report filters on a date when something has already happened in OPERA, the dates entered here should be for today’s date or earlier.

From. (Disabled if the OTB check box is selected.) Enter the calendar date to indicate the beginning of the Production Period for which the report is to be filtered. If this field is empty, no begin date will be considered.

To. (Mandatory). Select the end of the Production Period on which the report is filtered. When the OTB check box is selected, this field is populated with the system date and is disabled.

OTB. (On the Books) When this check box is selected, the report will be calculated based on On the Books figures. Other items are affected when OTB is selected:

The Production From Date field is disabled and the Production To Date field is populated with the System Date (Today’s Date) and disabled.
In the Same Time section, the Fixed Event Dates check box is enabled for calculations. See Fixed Event Dates below.
Note: When the OTB check box is not selected, the figures in the On the Books section are calculated from the event forecast tables (see below for Event Forecasting). When the OTB check box is not selected, the Production figures are calculated from the event change logs.

Property. (Available when the OPS_MHT2 license is active) Choose the property for which the events in this report should be filtered.

Origin. Select Origins. This LOV lists all of the possible values from the internal field allotment_origion. When an Origin is selected, only events from business blocks with this Origin will be considered. If no Origin is selected, all business blocks will be considered. Possible options are:

ORS (business blocks created in the ORS application)

SFA (business blocks created in the SFA application)

PMS (business blocks created in the PMS application)

SC (business blocks created in the S&C application)

EXT (business blocks created in an External system)

Book Type. (Available when the application parameter Blocks > Business Block Type is active) Select booking types from the Booking Types LOV that you would like to filter the report by. The Booking Types were configured in Configuration > Reservations > Business Blocks > Booking Types. Only the grouping for the selected Book Types will display in the report. If no value is selected, no booking type will be filtered.

Event

From/To. (Mandatory). Enter the event start and end date range to filter the events included in this report.

Type. Select the Event Types for which the report should be filtered. If no event type is selected, all event types will be considered.

Covers. (Available when an event type has been selected in the Type LOV. This LOV lists all event types filtered by the Event Type LOV. Select the event types that should be used for calculating covers. If no value is selected, all event types selected in the Event Type LOV will be considered.

Status

Status 1. (Mandatory) Select the Event Status Codes for filtering events in the 1st column in the Production and Same Time Last X sections.

Status 2. Select the Event Status Codes for filtering events in the 2nd column in the Production and Same Time Last X sections. If no status codes are selected, no calculation will be done for this column.

Status 3. Select the Event Status Codes for filtering events in the 3rd column in the Production and Same Time Last X sections. If no status codes are selected in the LOV, no calculation will be done for this column.

Variance based on. (1 of the 5 options must be selected)

All. When selected, the following calculations will be used:

Variance Revenue column will be calculated as ((Status 1 + Status 2 + Status3) - Budget).
Variance % column will be calculated as ((Revenue Variance / Budget) * 100).
Status 1. When selected, the following calculations will be used:

Variance Revenue column in the report will be calculated as (Status 1 – Budget).
Variance % column will be calculated as ((Revenue Variance / Budget) * 100).
Status 2. When selected, the following calculations will be used:

Variance Revenue column in the report will be calculated as (Status 2 – Budget).
Variance % column will be calculated as ((Revenue Variance / Budget) * 100).
Status 1 + Status 2. When selected, the following calculations will be used:

Variance Revenue column will be calculated as ((Status 1 + Status 2) – Budget).
Variance % column will be calculated as ((Revenue Variance / Budget) * 100).
Status 3. When selected, the following calculations will be used:

Variance Revenue column will be calculated as (Status 3 – Budget).
Variance % column will be calculated as ((Revenue Variance / Budget) * 100).
Same Time These options are enabled when the OTB check box is selected (only 1 of the 4 options can be selected).

Yesterday. Status 1, 2 & 3 are reported for same time yesterday. This calculation uses the same Event Start and End Date entered in the report parameter screen, the Production From Date is empty, and the Production To Date is (System Date – 1).

Last Week. Status 1, 2 & 3 are reported for the same time last week. This calculation uses the same Event Start and End Date entered in the report parameter screen, the Production From Date is empty, and the Production To Date is (System Date – 7).

Last Month. Status 1, 2 & 3 are reported for the same time last month. This calculation uses the same Event Start and End Date entered in the report parameter screen, the Production From Date is empty, and the Production To Date is (System Date – 30).

Last Year. Status 1, 2 & 3 are reported for the same time last year. This calculation uses the selected Event Start and End Date entered in the report parameter screen, the Production From Date is empty, and the Production To Date is the (System Date – 365).

Fixed Event Dates. The check box can be selected when one of the Same Time option buttons is selected.

When Fixed Event Dates is not selected, the Same Time Last X calculation subtracts the Event Dates as it does for Production Dates. The calculations are:

Yesterday. Status 1, 2 and 3 are reported for same time yesterday. This calculation uses Event Start and End Date entered in the report parameter screen minus (-) 1 year, the Production From Date is empty, and the Production To Date is (System Date – 1).
Last Week. Status 1, 2 and 3 are reported for the same time last week. This calculation uses the same Event Start and End Date entered in the report parameter screen minus (-) 1 year, the Production From Date is empty, and the Production To Date is (System Date – 7).
Last Month. Status 1, 2 and 3 are reported for the same time last month. This calculation uses the same Event Start and End Date entered in the report parameter screen minus (-) 1 year, the Production From Date is empty, and the Production To Date is (System Date – 30).
Last Year. Status 1, 2 and 3 are reported for the same time last year. This calculation uses the selected Event Start and End Date entered in the report parameter screen minus (-) 1 year, the Production From Date is empty, and the Production To Date is the (System Date – 365).
When Fixed Event Dates is selected, the Same Time Last X figures in the report are calculated for the Event Dates entered in the report parameter screen.

Yesterday. Status 1, 2 and 3 are reported for same time yesterday. This calculation uses the same Event Start and End Date entered in the report parameter screen, the Production From Date is empty, and the Production To Date is (System Date – 1).
Last Week. Status 1, 2 & 3 are reported for the same time last week. This calculation uses the same Event Start and End Date entered in the report parameter screen, the Production From Date is empty, and the Production To Date is (System Date – 7).
Last Month. Status 1, 2 and 3 are reported for the same time last month. This calculation uses the same Event Start and End Date entered in the report parameter screen, the Production From Date is empty, and the Production To Date is (System Date – 30).
Last Year. Status 1, 2 and 3 are reported for the same time last year. This calculation uses the selected Event Start and End Date entered in the report parameter screen, the Production From Date is empty, and the Production To Date is the (System Date – 365).
Owner. Select Owners. If no value is selected, then all Owners listed in the LOV will be considered.

Overall. Only Events from business blocks with this Overall Owner will be considered.

Rooms. Only Events from business blocks with this Rooms Owner will be considered.

Catering. Only Events from business blocks with this Catering Owner will be considered.

Block Types (1 of the 3 options must be selected)

All. Select if events from all business blocks will be considered. 3 groupings will be printed (Total Sales + Catering, Total Sales, and Total Catering).

Catering. Select if only events from business blocks marked as Catering Only will be considered. Only the Total Catering grouping will print.

Rooms. Select if only events from business blocks not marked as Catering Only will be considered. Only the Total Sales grouping will print.

Exclude from Forecast Event (1 of the 3 options must be selected)

Both. All events will be considered regardless of the Exclude from Forecast check box.

Yes. Only events marked as Exclude from Forecast will be considered.

No. Only events not marked as Exclude from Forecast will be considered.

Revenue Type

Display. (Mandatory). This LOV lists all active revenue types. Select the revenue types you want displayed in the report.

Avg Check. (Available when an revenue type has been selected in the Display LOV) This LOV lists all Active Revenue Types, filtered by the values selected in the Display LOV. The revenue types selected here will be used for calculating the Average Check. If no value is selected, all revenue types selected in the Display LOV will be considered. The Avg Check is calculated by dividing the event revenue (based on the Event & Revenue Types selected) by the number of Covers.

Group By (1 of the 5 options must be selected)

Month. If selected, the report will be grouped by the event arrival month, based on the selected Event From and To dates.

Market. If selected, the report will be grouped by the selected Market Segments. The Market Segment LOV displays when the Market option button is selected.

Market Segment. (Visible only if the Group by Market is selected.) If no market segment is selected in the Market Segment LOV, all market segments will be considered.

Meal Type. (Visible only if the application parameter Catering > CATERING MEALTYPES = Y.) When selected, the Meal Types LOV displays where you can select Meal Types to group the report by. The Meal Types available for selection were configured in Configuration > Catering > Catering Meal Type Setup. If no meal type is selected, no meal type will be filtered.

Event Type. If selected, the report will be grouped by selected Event Types.

Revenue – (One of the options must be selected)

Net. When selected, Catering Revenue will be calculated as:

Net Catering Price is calculated based on the Transaction Codes mapped in Revenue Type Cross Reference configuration (Configuration > Cashiering > Rev Type Cross Reference):
Included generates are deducted
Excluded generates are not added
Gross. When selected Catering Revenue will be calculated as:

Gross Catering Price is calculated based on the Transaction Codes mapped in Revenue Type Cross Reference configuration (Configuration > Cashiering > Rev Type Cross Reference):
Included generates are not deducted
Excluded generates are added
Currency. Select the currency you want used for calculating the report. All revenue figures will be reported in the selected currency. If no value is selected, the report will be calculated using the Base Currency of the logged in Property.

Note: Currency values in this report can be represented by an abbreviation when the application setting General > Currency Divisor Value is configured. For example, if values recorded in this report are too long to accurately display in the allotted space, such as 354,000, the currency divisor value set to K for 1000 can change that display to 354K so that all values over 1000 will display shortened and without decimals. The divisor value can also be set to M, which will shorten all amounts over 1 million by 5 digits and print them without decimals.
Report Data

The 1st grouping is based on the Block Type selected in the report parameter screen.

The 2nd grouping is based on the Group By selected in the report parameter screen.

Production / On the Books Section

Headers – When the OTB check box is selected, On the Books will print here. When the OTB check box is not selected, the Production Date range and Status Codes selected in the report parameter screen will be updated here.
Revenue Types – Each revenue type code selected in the Displayed filter on the report parameter screen is displayed.
Revenue – The total revenue for the grouping (Month, Meal Type, Event Type or Market Segment), status, and revenue types filtered on the event types selected in the Event Type filter in the report parameter screen.
Covers – The total attendees for the grouping (Month, Meal Type, Event Type or Market Segment) and status using the event types selected in the Covers filter in the report parameter screen.
Avg Check – Average Check for the grouping (Month, Meal Type, Event Type or Market Segment) and status. The Calculation is (Avg Check Revenue / Covers).
Variance to Budget – The header is updated based on the selection for Variance.

Revenue – Calculated based on the value selected in the Variance based on filter in the report parameter screen.
% - Column is calculated as ((Revenue Variance / Budget) * 100).
Same Time Last X Section

Status 1 – Same time last X figures for the Status Codes selected in the Status 1 filter in the report parameter screen.
Variance column calculated as (Status 1 (from the OTB|Production section) – Status 1 STLX).
Status 2 – Same time last X figures for the Status Codes selected in the Status 2 filter in the report parameter screen.
Variance column calculated as (Status 2 (from the OTB|Production section) – Status 2 STLX).
Status 3 – Same time last X figures for the Status Codes selected in the Status 3 filter in the report parameter screen.
Variance column calculated as (Status 3 (from the OTB|Production section) – Status 3 STLX).
Event Forecasting

On the Books Catering figures will be calculated using the standard calculation for catering forecasting.

If the application parameter Catering > Use Forecast Value Only is active:
If the Use Forecast Revenue Only check box is selected in the main Events screen, only Forecast Revenue for that Event will be reported.

If the Use Forecast Revenue Only check box is not selected in the main Events screen, the Expected Revenue for that Event will be reported.

If the Event is in an Actual status, the Billed Revenue for that Event will be reported.

If the application parameter Catering > Use Forecast Value Only is not active, the report will evaluate each Revenue Type for each Event.
If there is Guaranteed Rev, it will be reported.

If there is no Guaranteed Rev but there is Expected Rev, Expected Rev will be reported.

If there is no Expected Rev but there is Forecast Rev, Forecast Rev will be reported.

If the Event is in an Actual status, it will be reported as Billed Revenue.

Once Expected Revenue is added to the report, Forecast Revenue will not be changed for that Event and Revenue Type. So, even if the Resource is deleted, Forecast Revenue will no longer be reported.
