# Noshow Posting Rules

**Topic**: Noshow Posting
**Category**: General
**Source**: Noshow Posting\General\Noshow Posting Rules.md
**Generated**: 2025-10-09T10:55:22.521Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Noshow Posting

---

## Documentation Content

# Noshow Posting Rules

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/noshow_posting_rules_1.htm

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
Noshow Posting Rules

The Noshow Posting Rules functionality gives the ability for a property to post revenue against a no show reservation in order to realize the revenue and get the deposit off of the deposit ledger, but still show the reservation status as a No Show for statistical purposes. To do this, first the Cashiering>No Show and Cancellation Postings application function and End of Day>Post Revenue to No Shows application parameter must be active. Then, indicate what revenue transaction code the revenue will be posted against needs to be selected by the End of Day>No Show Posting Trn Code application setting.

Select Configuration>Reservations>Codes>Noshow Posting Rules to display the No Show Posting Rules screen. Using the No Show Posting Rules screen, you can configure rules that  indicate how much revenue should be posted to the reservation based on the source code, reservation type, or both for the arrival night.
No Show Posting Rules Screen
Adding and Editing No Show Posting Rules

To add a new no show posting rule, select the New button. To edit an existing no show posting rule, highlight your choice on the No Show Posting Rules screen and select the Edit button. The No Show Posting Rules - New or No Show Posting Rules - Edit screen appears.

Res. Type. Elect the down arrow and choose the reservation type the rule is being applied to. These reservation types are configured in Reservation Type configuration (See Reservation Types for details).

Source Code. Select the down arrow and choose the source code the rule applies to. These source codes are configured in the Source Code configuration (See Source Codes for details).

Posting Rule. Select the down arrow and choose the no show posting rule option of ALL NIGHTS, FIRST NIGHT, or DEPOSIT ONLY that will be applied.

ALL NIGHTS - Total rate amount for all nights of the reservation is posted.   If the reservation has multiple rate codes, then the system determines the amount for each night and will post it accordingly.
FIRST NIGHT - Amount for the first night of the reservation is posted.
DEPOSIT ONLY - Amount of all the deposits received is posted.Matured Deposits and No Show Revenue Posting During End of Day

Note: If a no show reservation does not fall within the configured schedule, then no revenue is posted and the deposit for that reservation remains on the deposit ledger.

Note: The following discussion assumes that the Cashiering>No Show and Cancellation Postings application function and End of Day>Post Revenue to No Shows application parameters are set to Y. The transaction code against which no-show revenue is posted is specified by the End of Day>No Show Posting Trn Code application setting. When packages are involved, if the guest has an all inclusive package rate, then the whole amount is considered as the rate amount for purposes of no-show revenue calculation. However, if the reservation has a separate room rate and package rate, then only the room rate is considered in the calculation of no show revenue.

During End of Day processing, all reservations that have been marked as No Show, and whose reservation type and/or source code make them subject to a no show posting rule, will have any associated deposits moved to the guest ledger (that is, the deposit will "mature"); then the appropriate no show revenue will be posted against the deposit based on the no show posting rule. Here are some examples:

All Nights Value - If the rate amount for the reservation is 200.00 and the reservation is for 3 nights, 600.00 is posted (assuming there are not rate changes) regardless of the deposit.

First Night Value - If the rate amount of the reservation is 200.00, regardless of the deposit, 200.00 is posted regardless of the deposit.

Deposit Only Value -

If the reservation does not have a deposit, no no-show revenue is posted.
If the reservation rate amount is 200.00 and the deposit is 100.00, 100.00 is posted.
If the reservation rate amount is 200.00 and the deposit is 300.00, 300.00 is posted.
When the posted revenue results in a debit or credit for the reservation, the reservation is matured to the guest ledger. Once on the guest ledger, the user has full cashiering capabilities and can zero out the folio to remove it from the ledger.
No Show Reservations with Outstanding Charges

A no show reservation may have a no show posting rule attached that results in an outstanding charge (an amount which is not covered by a deposit) being posted to the reservation. Such charges are posted to the reservation by End of Day processing on the proposed departure date. This functionality is enabled when the following conditions are met:

Cashiering>No Show and Cancellation Postings application function  is set to Y
End of Day>Post Revenue to No Show application parameter is set to Y.
In addition, the Open Folio lamp will display on the no show reservation if the following conditions are also met:

Cashiering>Post Stay Charges application function is set to Y
Cashiering>Open Folio application parameter is set to Y.
See Also

Reservation Types
Source Codes
