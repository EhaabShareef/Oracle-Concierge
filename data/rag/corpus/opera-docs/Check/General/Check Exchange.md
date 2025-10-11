# Check Exchange

**Topic**: Check
**Category**: General
**Source**: Check\General\Check Exchange.md
**Generated**: 2025-10-09T10:55:16.208Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Check

---

## Documentation Content

# Check Exchange

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/check_exchange.htm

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
Check Exchange

Use the Check Exchange screen to register the exchange of checks for cash. To access this screen select Cashiering>Cashier Functions>Check Exchange.

Note: The Cashiering >Check Exchange Paidout Trn Code application setting and the Cashiering>Check Trn Code application setting must be configured in order to enable check exchange.

Note: The Cashiering>Bypass Cashier Login application parameter may be used to speed access to Cashiering functions for users having a cashier ID associated with their user ID. If the Cashiering>Bypass Cashier Login application parameter is set to Y, and if you have previously logged in to Cashiering and the Cashier is still open, the Cashier Login screen does not appear when subsequently accessing Cashiering functions. If Bypass Cashier Login is set to N (the default), you are prompted for a Cashier Login each time a Cashiering function is accessed.

To record the check exchange, provide the following information and select OK.

Note: If the check exchange is being handled for a passerby, tab through the Room and Name fields, leaving them empty.

Note: Mandatory fields include the Amount and one of the following: Room, Name, or Passerby.

Room No. Select the down arrow to display the In House Guest Search screen . Use this screen to search for and select the room and guest for whom you are cashing a check. The Guest Name field will be automatically populated with the name of the guest in this room.

Name. Select the down arrow to display the Profile Search screen . Use this screen to search for and select the guest for whom you are cashing a check.

Amount. Enter the amount of the check being cashed.

Text. Enter a description of the transaction. By default, "Check" appears here.

Supplement. Enter the check number or other supplemental information.

Passer By. This field displays if you have not specified a Room or Guest Name. If the exchange transaction is being handled for someone other than a guest, enter the passer by's name (or other identification as required by your property) in this field . You must have an entry in either the Guest Name field or the Passer By field in order to complete the check exchange.

When you close your cashier (Cashiering>Close Cashier), you can identify check exchange transactions on the Cashier Closure Summary details. Each check exchange transaction will display as two lines:

The first line will show a credit for the amount of the check. The check number or other information you entered in the Check Exchange screen Supplement field will appear in the Reference column.
The second line will show a debit for the same amount in cash.
Copies of Receipt. The Cashiering>Print Receipt application setting determines the options available to you for printing receipts. The number of copies defaults to the number that is setup for the receipt in Configuration>Setup>Report Setup>Reports (See Report Setup for details). The settings are:

Always - (This is the default.) Always create and print a receipt. The Copies of Receipt field allows you to specify the number of copies of the receipt you want to print. The default is 1. When you select the Post button, the payment is posted and receipts are printed.
Note: If the Cashiering>Print Receipt application setting is set to Always, a payment receipt will not be generated for payments made to the direct bill Payment Code (that is payments associated with the transaction code specified by the Cashiering>AR Settlement Trn Code application setting).

Ask To Print - You have the option of printing or not printing a receipt. To print one or receipts, enter the number of copies in the Copies of Receipt field. The default is 1. When you select the Post button, you will be prompted to indicate whether you wish to print a receipt. The payment will be posted and, if you responded Yes to the Print prompt, receipts will be printed.
Do Not Print - Never print a receipt. The Copies of Receipt field will not appear on the screen. When you select the Post button, the payment is posted but no receipt is printed.
Note: Payment receipts can be printed in the guest's language as specified on the guest's profile if the General>Profile Language application function is set to Y. You must also have set up payment receipt reports in the appropriate languages and associated each with a language (see System Configuration>Setup>Report Setup).

See Also

Currency Exchange
