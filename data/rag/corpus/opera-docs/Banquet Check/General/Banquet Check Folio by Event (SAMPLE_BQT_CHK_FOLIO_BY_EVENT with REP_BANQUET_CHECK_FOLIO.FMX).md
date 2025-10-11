# Banquet Check Folio by Event (SAMPLE BQT CHK FOLIO BY EVENT with REP BANQUET CHECK FOLIO.FMX)

**Topic**: Banquet Check
**Category**: General
**Source**: Banquet Check\General\Banquet Check Folio by Event (SAMPLE_BQT_CHK_FOLIO_BY_EVENT with REP_BANQUET_CHECK_FOLIO.FMX).md
**Generated**: 2025-10-09T10:55:14.856Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Banquet Check

---

## Documentation Content

# Banquet Check Folio by Event (SAMPLE_BQT_CHK_FOLIO_BY_EVENT with REP_BANQUET_CHECK_FOLIO.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/sample_bqt_chk_folio_by_event_help.htm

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
Banquet Check Folio by Event (SAMPLE_BQT_CHK_FOLIO_BY_EVENT with REP_BANQUET_CHECK_FOLIO.FMX)

When selecting the report SAMPLE_BQT_CHK_FOLIO_BY_EVENT from the report module (Miscellaneous > Reports), the entire banquet check for all events and postings of the selected block will be produced. Available when the Catering > Event Posting application function is set to Y and a country has not been specified in the Country Mode field for the property in the Property Details. The Banquet Check Folio by Event report displays a breakdown of each posting that has been made for an event.

Notes:

This report is fully translatable and will print in the selected report language when printed from Reports (if the appropriate translations exist). When this report is printed from within the Even Posting module, the Banquet Check will print in the configured language of the selected  'Print Contact'. If no translations exists for the contact language, the check will print in English.

This report requires that the user be granted the EVENT PRINT permission in the selected property to run the report. Also, the Property LOV in this report is further limited by the properties to which the user has the appropriate access granted.
Report Filter Criteria

Property. Available when the OPS_MHT2 license is active, choose the property for which the report should be printed.

Booking Date Range. Booking Departure Date Range. Folios for all bookings that have departed or are due to depart  that fall within this date range are printed. Both of these fields must have a date in them for this report to process.

Event Date Range. Allows the selection of an event date range for which to print on the report.

Business Block. Allows the selection of one or several specific business blocks for which to print.

Event Printing Method. The possible selections are ‘Continuously’, ‘Master & Sub together on one page’, ‘One Event per Page’ or ‘Programme ID per page’.

'Continuously' will print an event itinerary by date and time that includes all events for the same date/booking on the first page of the BEO. This is followed by the event resources and details; again, in date and time order, but not separated from each other by event id’s or dates. Next a page break is inserted and the following date's events for the same booking, etc.
'Master & Sub' will print regular events with a page break between events, but will keep master events together with their associated sub-events.
'One Event per Page' will insert a page break after each event.
Available when the Catering > Event Programme application function is set to Y, 'Programme ID per page' will insert a page break between each Programme ID, so that each falls on a different page.
Revenue Summary. From the drop down menu, select how to display the revenue summary on the report with No Summary, By Revenue Group, or By Revenue Type.

Print Account. Print Account will default to the Account marked as PT for the Business Block from the Name Select  screen. If a different Account should be printed on the BEO, select the Print Account ellipsis and click the PT column to select another Account already linked to the business block.

Print Contact. Print Contact will default to the Contact marked as PT for the Business Block from the Name Select screen.  If a different Contact should be printed on the BEO, select the Print Contact ellipsis to select another Contact already linked to the business block.

Note: When the Banquet Check Folio is printed for more than one Booking, the 'Print Account' and 'Print Contact' are pulled by default.  No option will be provided to select a different Account or Contact for Printing. If no 'Print Account' or 'Print Contact' has been selected for a booking, the default hierarchy is used. Additionally, when no relationship exists between the 'Print Account' and the 'Print Contact', the Print Contact will display in red.

Page Break Per Day. Select to summarize each day and print each day on its own page.

Include PMS Postings. Select to print another group labeled "Other Postings" after the last revenue group that prints all postings that are not linked to event management.

Display Discounts. Select this check box to display the discounted percentage and discounted price of a Resource: Space, Menu, or Item. The original price also displays for comparison. A summary at the end of the report displays the 'Total Discount xxx.xx' for all resources. This informs guests of how much they saved.

Currency. Select the currency to print the report in from the drop down list.
