# Block Conversion (REP BLOCK CONVERSION.REP with REP BLOCK CONVERSION.FMX)

**Topic**: Block
**Category**: General
**Source**: Block\General\Block Conversion (REP_BLOCK_CONVERSION.REP with REP_BLOCK_CONVERSION.FMX).md
**Generated**: 2025-10-09T10:55:15.119Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Block

---

## Documentation Content

# Block Conversion (REP_BLOCK_CONVERSION.REP with REP_BLOCK_CONVERSION.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/rep_block_conversion_help.htm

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
Block Conversion (REP_BLOCK_CONVERSION.REP with REP_BLOCK_CONVERSION.FMX)

The Booking Conversion Report will calculate the booking conversion to an ACTUAL status for any date range in absolute figures as well as conversion percentages.

For the selected date range all bookings that have reached a final status will print, subject to status selection. From there the bookings are summarized into ACTUAL bookings (considered CONVERTED) and bookings on other final statuses. These other final statuses will very commonly be LOST or CANCELLED status types. It is possible to specify one additional non-final status to be included in the actual total. This status would typically be a DEFINITE or equivalent status that has not yet turned to actual, but is highly expected to do so.

The report summary will then calculate the ratio of all bookings on a final status in the selected date range versus those bookings that have turned ACTUAL (or are highly likely to do so).

This report gives an accurate picture of how many bookings taken are actually materializing, versus those getting canceled at a later stage. It might also help filter out 'Black Sheep' accounts that cancel more business than they provide.

Note: This report requires that the user be granted the BLOCK PRINT permission in the selected property to run the report. Also, the Property LOV in this report is further limited by the properties to which the user has the appropriate access granted.
Selection Criteria

Property. Available when OPS_MHT2 license is active. Choose the property for which the report should be printed.

Date Range. The arrival date range of the bookings you wish to review on this report (e.g., arrivals between 09/01/2007 and 09/30/2007)

Account. Select accounts to review on this report

Current Status. Use this option to select bookings by their current status. The LOV for Current Status on this report will only show FINAL statuses, meaning statuses that do not have any further follow-on status assigned to them in configuration (e.g., actual, lost, canceled).

Note: When the Business Block status is ACTUAL, the Net Rate, Gross Rate and Net Room Revenues are calculated based on Picked-up figures.

Status not turned. Allows selection of ONE other status that is configured directly prior to the ACTUAL status (e.g., definite). This will allow inclusion of bookings that are highly likely to turn Actual in the near future into the 'converted' statistics. The LOV will only show statuses that have the actual status configured as follow-on status in the status flow configuration.

Market Segment. Use this filter to select bookings in a particular market segment, for example, nationwide or corporate local.

Revenue Types 1-5. Use this option to select the catering revenue types to use to calculate the catering revenue figures from and in what order these revenue types print on the report

Note: Each revenue type field is multi-select and will allow for multiple selections of revenue types per field. When revenue types are combined, for instance FOOD and BEVERAGE, the revenue type values are likewise subtotaled. As well, the filters for Revenue Types are mutually exclusive. Once one is selected, it is not available for selection in another Revenue Type column.

Currency. Select the currency type in which to display revenue values on this report.
Report Data

The first part of the report prints the booking details in two lines per booking record. The details shown for each booking include: booking status, catering status, booking name, booking id, arrival date, departure date, catering revenue types 1 -5 (as selected in filter), initial number of rooms booked, total number of rooms booked, net room rate, gross room rate, Breakfast included flag, market segment, net room revenue, total catering revenue, total revenue and the reason lost, canceled or turned down for those bookings on a cancel status.

Note: The INITIAL room night figure is taken from the INITIAL block snapshot, not from the original block figures themselves. Therefore block snapshots must be utilized in order to have this figure appear on the report.

Catering Revenue will print as per the regular principle; if an event is actual, the Actual/Billed revenue will print. If no Actual/Billed revenue exist (and when event is not yet actual), the Guaranteed/Expected revenues will be checked. If Guaranteed Revenue is higher than Expected Revenue, Guaranteed Revenue will print. Otherwise Expected Revenue will print. If Expected/Guaranteed Revenues do not exist, Forecast Revenues will print.

An exception to the above rule will be made when the application parameter Catering>Use Forecast Value Only is active. In this case all events will be created with the flag Use Forecast Revenue Only checked. While this flag is checked all catering revenue in this report will only come from the forecast figures, even if expected or guaranteed figures do exist. The flag will be unchecked automatically when the event turns actual, but can also manually be unchecked earlier in the life of the event.

The report summary that prints at the end is composed of four lines:

Line1: Will summarize ALL bookings listed on the report. Their room nights and revenues are likewise summarized.
Line2: Will summarize all bookings, their room nights and revenues, on actual status plus those bookings on the status defined in filter ‘Status not turned’. This line represents the CONVERTED business.
Line3: Will calculate conversion percentages and factors of actual / converted bookings (line2) versus ALL bookings (line1). I.e. what percentage of all taken bookings has turned actual as opposed to having been lost or canceled.
Line4: Will split out the number of bookings, revenues and room nights of those bookings that are on the status 'Status not turned', that are not 'quite there yet'. To get a clearer picture of the business that potentially will turn actual, but still has a chance of getting canceled.
