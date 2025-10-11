# Account Maintenance for Revenue Pools

**Topic**: Account
**Category**: Operations
**Source**: Account\Operations\Account Maintenance for Revenue Pools.md
**Generated**: 2025-10-09T10:55:13.344Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Account

---

## Documentation Content

# Account Maintenance for Revenue Pools

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/strata_style_management_understanding_the_account_maintenance_screen_trust_account.htm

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
Account Maintenance for Revenue Pools

The Account Maintenance screen allows you to view and work with the specific transactions in a revenue pool. From this screen, you can search for a transaction by date or by transaction code, view and edit the details of existing transactions, place transactions on hold, post new transactions, and for accounts with an Open status, you can settle the transactions.

When the Ownership > Revenue Pooling application function is set to Y, access the Account Maintenance screen, select the Select button from the Revenue Pools screen. The Account Maintenance screen appears.
Search Criteria

From Date/To Date. Enter the range of dates for the invoices to find for the account.

Conf No. Enter the confirmation number associated to the reservation.

Trn. Code. Select the down arrow to select a transaction code to search for.
Display Area

Revenue Pool. Revenue Pool Account.

Note: When a revenue pool account is created automatically in OVOS, a "TA" prefix will be added to the account number. Revenue Pool Accounts are automatically created during the night audit when the previous revenue pool has ended. This new revenue pool account would display as TA-VDR2011JUL when it is automatically created.

Amount On Hold. Amount that is on hold for the revenue pool account.

Account Balance. Balance for the revenue pool account.
Search Results Grid

Displays the results of the query, including the following fields:

H. Available when the Ownership>Hold AR Revenue application parameter is set to Y, click in this field to manually place a transaction on hold or take it off of hold. An "H" appears in this field if the transaction is on hold. This functionality is especially valuable in a non-pooled environment, as it gives users the ability to hold payment based on an unpaid invoice. Once an invoice is paid, the hold status can be manually taken off.

Note: The Transactions on Hold Report provides a synopsis of transactions that are on hold. Refer to this report and then manually take the transaction off of the hold status.

If the hold status is manually changed (either placed on hold or taken off), the Reason for Changing Hold Status prompt appears. Enter a short description of why the hold status changed and select the OK button. This information appears in the Reason for hold/un-hold field, described below.

Date. The date of the transaction.

Reason for hold/un-hold. The reason the transaction was put on hold or taken off of hold. This information is entered via the Reason for Changing Hold Status prompt, which appears when a transaction is put on/taken off hold.

Code. The transaction code.

Description. A description of the transaction code.

Amount. The amount of the transaction.

Note: When the GET/TAT Handling application function is set to Y, the amounts of GET (General Excise Tax) and TAT (Transient Accommodation Tax) are displayed for the amounts of revenue made that is being added to the revenue pool and has a yellow background for the line item. When the revenue pool is being settled, the GET/TAT amounts will be disbursed to the owners based on the Revenue Share %. At this time, the GET and TAT flags on the contract are referenced to decide if the counter debit transactions for GET / TAT withhold are posted or not. See Contract Owner Tab for details.

When settling the revenue pool, the GET and TAT transactions will be displayed on separate screens at the end as if unit element is being settled.

Supplement. Any supplemental information associated with the transaction.

Reference. Any reference information.

Currency. The currency used in the transaction.

Cashier. The cashier who took the payment.

User. The user who performed the posting, such as posting a charge to the revenue pool.

Time. The time the transaction was posted.
Buttons

Details. Expands the screen to display additional information about the account, including the account type, contact information, and AR aging information.

Report. Opens the Reports Parameter form that allows the user to Preview, Print, or File the Revenue Pool Account Statement. See Revenue Pool Account Statements for details.

Settle. During an open period only, allows you to settle the transactions.

Post. Allows you to post additional transactions to the account. You can only post transactions during an open or current period.

Edit. Opens the Edit Transaction Details screen to edit certain details of a transaction (including supplemental information). Not available if no postings have been made to the account.

See Also

About Revenue Pools
Understanding the Revenue Pool Accounts Screen
Posting New Transactions
Editing Transactions
Settling Revenue Pool Transactions
Understanding Revenue Pool Account Statements
Revenue Pooling
