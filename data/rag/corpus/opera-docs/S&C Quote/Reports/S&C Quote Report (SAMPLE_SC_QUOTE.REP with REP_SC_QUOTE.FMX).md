# S&C Quote Report (SAMPLE SC QUOTE.REP with REP SC QUOTE.FMX)

**Topic**: S&C Quote
**Category**: Reports
**Source**: S&C Quote\Reports\S&C Quote Report (SAMPLE_SC_QUOTE.REP with REP_SC_QUOTE.FMX).md
**Generated**: 2025-10-09T10:55:26.740Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: S&C Quote

---

## Documentation Content

# S&C Quote Report (SAMPLE_SC_QUOTE.REP with REP_SC_QUOTE.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/sample_sc_quote_help.htm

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
S&C Quote Report (SAMPLE_SC_QUOTE.REP with REP_SC_QUOTE.FMX)

The S&C Quote Report displays day-by-day catering and accommodation details. Using a BI Publisher template, properties can produce a customized quote from a wide range of OPERA data sources that include unit prices and revenue for both net and gross amounts. The customer-facing document includes conditional text that can be modified or removed, areas to add the hotel's photos and logo, the ability to print in different languages, and a system that allows incrementing the version number whenever changes are saved. The report contains several sections: the detail of the event, the particular conditions of the sale, the general conditions of the sale, and the approval page for the customer signature.
S&C Quote Report Overview

Some information on calculations and configuration, include:

Net amounts for guest rooms include PMS package elements. Net amounts do not include generates/taxes for the guest room or for included PMS packages.
Gross amounts include all generates/taxes. A check box on the report parameter screen (Add Excluded Pkg Elements to Gross Revenue) allows the user to include or exclude "excluded" PMS package elements in the gross price and revenue. If selected, excluded PMS package elements and their generates will be included in the gross amount for room rate and room revenue. If not selected, these excluded elements will not be part of the gross room rate and revenue.
Catering revenue net and gross values are based on transaction code generates, depending on the revenue type cross reference configured for the catering revenue type in Configuration > Cashiering > Rev. Type Cross Reference. (See the topic Revenue Type Cross Reference.)
Rooms Revenue is calculated based on generates linked to the rooms transaction codes. When packages are included in the room rate, these will NOT be deducted for the net amount, but their respective generates and taxes will.
City tax is calculated as a total amount across the whole business block. City tax has to be set up as an excluded PMS package element and selected on the report parameter screen (City Tax Pkg) for the amount to be correctly calculated.
If several events are configured for the same date with the same start and end dates, same event type, same set-up style, same number of attendees, and same space rental revenue, these events will print combined into one line, rather than separately (e.g., for break-out rooms). Any non-F&B resources that are attached to several of these combined events and are the same item and same price across these combined events, will also print combined into one line underneath the combined events line. Menus will NOT print combined, even if the same menu may be attached to several of the combined events.
Business Block Notes and Banking Notes (from Property Notes) can be selected on the report parameter screen to be printed.
If a deposit schedule has been entered for the business block, this will print in the terms and conditions area of the report.
Consumption based menus / menu items will not print revenue and taxes on the report. The quantity of menu items will always appear as '1' for consumption based menu items on the report, irrespectively of what has actually been entered as the quantity in OPERA. If two consumption based menus containing the same non-included menu items are booked for the same event, the menu items will print for both menus.
This report contains a lot of conditional text for the catering section of the report based on event types. These conditions can either be removed or amended per the hotel's need.
The report parameter screen has a check box (Attach Quote to BB) that when selected, will attach the quote to the business block. A Quote Id (other than the contract number), will default to the first three letters of the business block description and the creation date of the business block in YYMMDD format. This Quote Id can be incremented when printing the report by selecting Increase Quote Prompt check box on the report parameter screen.Selection Criteria

Property. (Available when the OPS_MHT2 license is active; otherwise, the logged in property displays as read-only.) In a multi-property environment, choose the properties for which the report should be printed.

Business Block. This is mandatory. Select the business blocks for which you want to print this report. The Business Block ID defaults when the report is called from the booking module (Business Block > Reports button). This report cannot be printed over a date range – only for specific business blocks.

Note Type for Business Block

Note Type. Select the business block note types to print on the report. Only notes checked as ‘External’ will print on the report.

Event Status. Select the event statuses of events to be included in the report (e.g., typically not those that were lost or canceled).

Breakfast Pkg. Select PMS package codes that represent breakfast packages. These will be used in the accommodation section of the report to indicate if breakfast is included or excluded from the rate.

City Tax Pkg. Select one PMS package code that represents city tax. This will be used to calculate city tax on accommodations.

Print Account. Displays the account name that will print on the report, depending on the selected ‘Print Account’ on the business block.

Print Contact: Displays the contact name that will print on the report, depending on the selected ‘Print Contact’ on the business block.

Note Type for Banking Details

Note Type. Select the Note Type for Banking Notes to Print. The LOV displays all note types that are configured for property notes.

Add Excluded Pkg Elements to Gross Revenue. When selected, excluded package elements and their taxes will be added to the gross revenue amount calculation. When not checked, excluded package elements and their taxes will not be added to the gross revenue calculation.

Increase Quote Id. When selected, a prompt will appear if the Quote Id for this quote should be increased. If the prompt is answered Yes, the new Quote Id will be incremented by .01. If answered No, the Quote Id will not be incremented. When not selected, no prompt to increase the Quote Id will appear.

Attach Quote to BB. (Access to this option is controlled by the application function General > File Attachments. When set to N, this check box is NOT visible.) When selected, the final report in PDF format will be linked to the Business Block as an attachment. When the application parameter Blocks > Global Auto Attachments is active (Y), this report will be attached to the Business Block Globally to live properties in the same schema. When set to N, the report will be attached to the Business Block Locally and not be available to other properties in the schema. See Attachment Handling for SFA for more information about this report's attachment in SFA.

Currency. Available when the application function Rates > Multi Currency is active, this selection allows the conversion of foreign currency to a property's base or catering currency when the foreign currency has a defined exchange rate for posting.

Exch. Rate Date. If selected, enter a date or use the calendar tool to select the effective date of the exchange rate for the specified currency. The prices in the report will be calculated using the exchange rate for the specified currency as it was on that date.

Creation Date. If selected, the exchange rate for the specified currency will be calculated based on the exchange rate as it was on the booking creation date.

Distributed Date. If selected, the exchange rate for the specified currency will be calculated based on the exchange rate as it was on the date the Distributed Date check box was selected.
Report Output

This is a sample page of the S&C Quote Report.
