# Credit Card History (creditcard history with CAS7.FMX)

**Topic**: Credit Cards
**Category**: General
**Source**: Credit Cards\General\Credit Card History (creditcard_history with CAS7.FMX).md
**Generated**: 2025-10-09T10:55:17.401Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Credit Cards

---

## Documentation Content

# Credit Card History (creditcard_history with CAS7.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/creditcard_history_help.htm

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
Credit Card History (creditcard_history with CAS7.FMX)

The report summarizes all credit card transactions within the selected time frame, grouped by reservations, credit card number and folio window (when the RESERVATIONS > PAYMENT TYPES PER WINDOW application function is set to Y). That means that you will see only one row per reservation/credit card/window. If there are any approvals in the systems for the credit card transactions those will be printed individually underneath each reservation.

If you are looking for charges on a specific credit card number, you can enter that credit card number as a filter. For security reasons, OPERA does not display a list of values of credit card numbers.

The report output is divided into three sections – Reservations, AR, and Passerby. Deposit payments will also be included on the report output in the Reservation section.
Selection Criteria
Transaction Date Range

Transaction Date Range. Enter a Date Range that the posting occurred in the Property. This is regardless of the Arrival and Departure Date of the Reservation.
Filters

Credit Card Number. Type the full credit card number to display on the report.

Note: When the CC Vault Function is active, select the credit card icon to display the Payment Application in order to swipe the guests credit card or manually enter the guests credit card details. See Credit Card Vault for details.

Guest Name. Manually type the name of the guest associated with the credit card.

Credit Card Type. Multi-select Credit Card Types list of values for filtering your report on specific credit card types. When selecting all the credit card types from the list of values, all of the selections will be populated in this field.
Display

Approval Details. Include the Approval Amount and Approval Code that makes up the total approval amount. The AR and Passerby section will not include a breakdown of Approval Details (if selected to print) because we do not store the details for these credit card settlements.

Note: If a payment is authorized under one reservation, then transferred to another reservation, the authorization details (Approval Code and Approval Amount) will be displayed under the new reservation.

Sort Order. Alphabetical, Credit Card Number.

Card Entry. Indicates the card entry method: Swiped, Chip, Manual, or blank when unknown.
