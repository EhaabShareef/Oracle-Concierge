# Fixed Charges

**Topic**: Fixed Charges
**Category**: General
**Source**: Fixed Charges\General\Fixed Charges.md
**Generated**: 2025-10-09T10:55:19.525Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Fixed Charges

---

## Documentation Content

# Fixed Charges

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/fixed_charges_reservations_1.htm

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
Fixed Charges

Fixed charges can be posted to guest bills (if the CASHIERING > FIXED CHARGES application function is set to Y) and to AR accounts (if the AR > AR FIXED CHARGES application function is set to Y).

Note: Fixed charges will not post for dates that had an Advanced Bill processed.

It may happen that the same transaction is posted to a guest's bill or to an AR account on a regular schedule (e.g., daily or weekly). For example, charges for a rollaway bed, valet service, or parking might be incurred each day of the guest's stay. The Fixed Charges feature lets you identify these kinds of recurring charges so they can be automatically posted during the End of Day process. The Fixed Charges feature also offers a convenient way to automatically post a fixed charge once, on a specific date.

For AR fixed charges, OPERA creates a new invoice each time the charge is posted by the End of Day process. OPERA automatically assigns an invoice number.

Normally, fixed charges that are to be applied to a guest's bill are specified at the time the reservation is made or at check-in time. At check-out, it may be too late to specify fixed charges so they correctly affect billing.

The Fixed Charges screen allows you to view, modify and enter fixed charges. For reservation fixed charges, this screen is accessible from both the Reservations module and the Cashiering module. From the Reservation screen or from the Billing screen, select the Options button to display the Options Menu screen. Select the Fixed Charges button to display the Fixed Charges screen. For AR fixed charges, select the Fixed Charges button from the AR Maintenance Options Menu screen.

Note: When you select the Fixed Charges button and there are existing fixed charges attached to the reservation (or to the AR account when working with AR fixed charges), the Fixed Charges screen displays. Otherwise, the Fixed Charges - New screen appears.

The Fixed Charges screen shows existing fixed charges that have been set up for the guest (or for the AR account when working with AR fixed charges). The grid includes the following information.

Trn. Code. Transaction code for the fixed charge.

Description. Description of the transaction code.

Qty. Number of units to be charged.

Amount. Unit price of the item.

Note: Fixed charges are always posted in the local base currency for the property.

Frequency. How often the fixed charge is to be posted to the guest's bill (or AR account).

Begin Date. First date when the fixed charge can be posted.

End Date. Last date when the fixed charge can be posted.

You can remove a fixed charge from the grid and prevent future postings of the fixed charge by highlighting the line item and selecting the Delete button.
Adding or Editing Fixed Charges

Select the New button to add a new fixed charge to the guest's bill, or highlight an existing fixed charge and select Edit to make changes to the fixed charge. The Fixed Charges Input screen appears. Use this screen to define the transaction code, quantity and price, the frequency, and the effective dates for the fixed charge.
Heading Information for Fixed Charges when Accessed from Reservations or Cashiering

When you access the Fixed Charges - New or Fixed Charges - Edit screen from Reservations or Cashiering, the following read-only heading fields are provided:

Name. The name of the guest to whom the fixed charge will be posted. For AR fixed charges, the name on the AR account. This field is view-only.

Nights. The number of nights the guest is staying. This field is view-only. (Not available for AR fixed charges.)

Arrival. The guest's arrival date. This field is view-only. (Not available for AR fixed charges.)

Departure. The guest's departure date. This field is view-only. (Not available for AR fixed charges.)
Heading Information for Fixed Charges when Accessed from AR

When you access the Fixed Charges - New or Fixed Charges - Edit screen from AR, the following read-only heading fields are provided:

Account Name. AR account name.

Account No. AR account number.

Balance. AR account balance.

Frequency. Select the frequency with which the fixed charge should be posted.

Note: When specific dates are specified for posting of fixed charges, the date is based on the calendar year, not on any fiscal periods that might be set up for the property.

Once. Post the charge one time. When this option is selected, the End Date field is unavailable.
Daily. Post the charge every day.
Weekly. Post the charge once a week. When this option is selected, the Day to Execute field appears. Select the down arrow to choose the day of the week (1=Sunday, 2=Monday, 3= Tuesday, etc.) to have the fixed charge posted.
Monthly. Post the charge once a month. When this option is selected, the Day to Execute field becomes available. Select any number from 1 to 31 or END. Numbers 1 through 31 trigger a posting on that date each month. If the date does not occur in a month (e.g., some months have fewer than 31 days) no posting will occur in that month. END will always post on the last day of the month.
Quarterly. Post the charge once a quarter. When this option is selected, the Day to Execute field becomes available. Fixed charges are posted every quarter, that is, every three months. Select the down arrow to choose the date during the last month in the quarter to have the fixed charge posted. For example, if you select 15, the fixed charges are posted on the 15th of March, the 15th of June, the 15th of September, and the 15th of December. To post the charge on the last day of the quarter, regardless of the date, select END.
Yearly. Post the charge once a year. When this option is selected, the Date to Execute field becomes available. Fixed charges will be posted every year on the month and day you select. The year portion of the date is ignored.
Begin Date/End Date. The Begin Date and the End Date determine the period when the fixed charge can be posted to the guest's bill. The fixed charge will always be posted by the End of Day process on the Begin Date. Thereafter, the Frequency determines if and when the fixed charge is again posted by subsequent Night Audits. The End Date is the date of the last End of Day process during which the charge can be posted.

For reservation fixed charges, by default, the Begin Date is pre-populated with the guest's arrival date or today's date if it is later than the arrival date. The End Date is pre-populated with the guest's departure date. You can change these dates to any future dates during the guest's stay.

If the reservation dates change after fixed charge dates have been specified, one of two conditions may result:

If any of the dates overlap, the fixed charge will remain in-effect for those dates. For example, assume a reservation arrives on 6/22 and departs on 6/28, and fixed charges are set daily for the entire stay. If the arrival date is changed to 6/26, the fixed charge will still post for 6/26 and 6/27.
If the reservation dates are changed to 6/30 through 7/1 — completely outside of the original dates — the fixed charge is removed.
If the begin date of the fixed charge is equal to the arrival date of the reservation and the arrival date is changed to a sooner arrival date, then the begin date for the fixed charge will be blank. This signifies that the new begin date for the fixed charge will start on the new arrival date for the reservation.
If the end date of the fixed charge is equal to the departure date of the reservation and the departure date is extended, then the end date for the fixed charge will be blank. This signifies that the new end date for the fixed charge is the same as the departure date of the reservation.
When reservation dates are changed for a reservation having fixed charges, the message "Please verify the reservation's fixed charges" alerts the user to review the effect that the date change may have on fixed charge posting.

Blank date fields are allowed when the Daily frequency option button is selected. When Daily is selected and the date fields are blank, fixed charges will post as if the Begin Date is the reservation arrival date (or today's date if it is later than the arrival date) and the End Date is the reservation departure date.

For AR fixed charges, the default begin and end dates are the current business date. Blank dates are not allowed.

Transaction Code. Transaction code for the fixed charge. Select the down arrow to display the transaction code LOV. Once a transaction code has been selected, the description of the code appears next to this field.

Note: Prior to saving the record, after a Trn Code has been selected, reselecting the LOV might not show the entire list of all the transaction codes. To display all Trn Codes, highlight the selected Trn Code and click the Delete button to remove it from the field. Now click the down arrow, and all Trn Codes will be displayed. The Trn Code field also allows a partial search.

Article Code. (Available when the Cashiering > Articles application function is set to Y. Not available for AR fixed charges.) If articles are configured for your property, you can enter an article code, preceded by a dot, in the Transaction Code field. If you do so, the Transaction Code field changes to display the appropriate transaction code and the article code automatically appears in this view-only field. See Posting Transactions for details.

Room Nts. Number of nights for which the fixed charge will be applied. Available when the OPP_GCA Comp Accounting add-on license is active and a Lodging type transaction code having the Track Nights configuration option selected is chosen in the Transaction Code field. For a day use reservation, the Fixed Charge will post at the same time when the Room Charge is posted.

Amount. Unit price of the item.

Note: Fixed charges are always posted in the local base currency for the property.

Quantity. Number of units to be charged.

Supplement. Enter any supplemental information. For example, for a fixed parking charge you may want to enter a parking ticket number or parking space number.
Applying Fixed Charges to All Members of a Group

When you apply a fixed charge to a reservation in a group (such as a component group or a business block), you are prompted whether you want to apply the same fixed charge to other group reservations. (See Group Reservation Management for details.)

If you choose to apply the fixed charge to All Members of the Group, the new fixed charge will be applied to all other group reservations provided the begin date of the fixed charge is equal to or after the arrival date of the reservation and the fixed charge end date is before or equal to the departure date of the reservation.

See Also

Billing
Reservation Screen
Articles Setup
