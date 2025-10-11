# Business Block Listing (REP BUSBLOCK LIST.REP with REP BUSBLOCK LIST.FMX)

**Topic**: Business Blocks
**Category**: General
**Source**: Business Blocks\General\Business Block Listing (REP_BUSBLOCK_LIST.REP with REP_BUSBLOCK_LIST.FMX).md
**Generated**: 2025-10-09T10:55:15.320Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Business Blocks

---

## Documentation Content

# Business Block Listing (REP_BUSBLOCK_LIST.REP with REP_BUSBLOCK_LIST.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/rep_busblock_list_help_1.htm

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
Business Block Listing (REP_BUSBLOCK_LIST.REP with REP_BUSBLOCK_LIST.FMX)

The Business Block Listing report only displays when the OPS <version number> Sales & Catering license code is active. This is a line report that displays much of the business block details for a list of bookings. It has multiple filter combinations and sort options and is useful to follow up on group booking decision dates, cutoff date or to provide a list of booking due to arrive in the coming weeks or months.

Note: When the OPR <version number> ORS license code is active, the Select Property screen appears prior to the REP_BUSBLOCK_LIST.FMX screen. Choose the property you want to view and select the OK button. The REP_BUSBLOCK_LIST.FMX screen appears.

Note: This report requires that the user be granted the BLOCK PRINT permission in the selected property to run the report. Also, the Property LOV in this report is further limited by the properties to which the user has the appropriate access granted.
Selection Criteria

Arrival Date Range (From/To). The arrival date range for the bookings to review on this report (e.g., arrivals between 12/12/06 and 12/24/06).

Decision Date Range (From/To). The decision date range for the bookings to review on this report.

Cutoff Date Range (From/To). The cutoff date range for the bookings to review on this report.

Block Types (All/Catering/Rooms). Determines if only bookings with room details only, only ‘catering only’ bookings or all bookings should be included. The decision date filter and cutoff date filter only look at the ROOMS decision and cutoff dates in any case.

Company. Multi Select LOV to display specific companies in the results of the report.

Travel Agent. Multi Select LOV to display specific travel agents in the results of the report.

Group By. Defines the first sort/group order for which a sub-total should be calculated and printed on group change.

Sort Order. Displays the Sort Order screen which allows you to select the order of the filter criteria you have selected for this report. Available options are: Arrival Date, Cutoff Date, Decision Date, Overall Owner, Rooms Owner, Catering Owner, Booking Status.

Page Break. Defines if a page break should occur after at each change in the group as defined in ‘Group By’.

Property. Available when the OPS_MHT2 license is active; choose the property, or properties, for which the report should be printed.

Block Status. Multi Select LOV allowing specific selection of a business block status. Typically a lost, canceled, or refused status would be chosen here.

Overall Owner. Multi Select LOV allowing for the selection of specific overall booking owners.

Rooms Owner. Multi Select LOV allowing for the selection of specific rooms owners.

Catering Owner. Multi Select LOV allowing for the selection of specific catering owners.

Exclude Lost/Canceled Catering Revenue. Select this check-box to exclude all revenues from Lost or Cancelled Catering Events. If left unchecked, all the canceled or lost revenue is included in this report.

Currency. Select the currency type in which to display revenue type values on this report.
Report Data

Booking information that prints on this report includes: Business Block ID, Contact Name, Agent or Source Account Name, Block Code, Account Name, Business Block Name, Arrival Date, Departure Date, Current Block Status, and the Date the booking was changed to this status. Also included are Rooms Owner, Catering Owner, and Overall Owner as well as the Rooms Decision Date, Rooms Cut-off Date, Total Room Nights, Average Room Rate, Rooms Revenue, and Total Revenue. The total revenue figure is calculated on room revenue plus the revenue from catering events. When the business block catering status is ACTUAL, the total revenue is calculated based on the billed event revenue.

The Master Allocations Room Nights, Room Revenue, and Total Revenue columns are calculated based on Available rooms (not Blocked rooms).

For business blocks with any status prior to an ACTUAL status, the booked room nights and revenue are shown as they exist in the Room Grid. If rates are used that are inclusive of taxes and/or packages, these elements are NOT calculated out and the rates and revenues are displayed as GROSS. For business blocks in an ACTUAL status, the picked-up number of rooms, picked-up rates and revenues are displayed as they are calculated from the pick-up reservations. In this case, the revenue and average room rate are NET of any taxes or package elements.

Account Name is displayed according to the following profile type hierarchy:

If a Company profile is attached to the business block, the Company profile name appears.
If a Company profile is not attached to the business block but a Travel Agent is attached, the Travel Agent profile name appears.
If neither a Company profile nor a Travel Agent profile is attached to the business block, and a Source profile is attached, the Source profile name appears.
Note: Master Allocations will be indicated an asterisk (*) both next to the Master Allocation Name, and in the footer of the report.

Note: When the application parameter Use Forecast Value Only is set to Y and an Event has an F&B Minimum Rate Code attached, forecasted revenue will not be reported or recorded for the Revenue Types that are configured to contribute to the F&B Minimum. If the Rate Code is changed to one that does not require a minimum and expected revenue has not been added to those revenue types, the forecasted revenue for revenue types configured to contribute to the F&B Minimum will be reported.
