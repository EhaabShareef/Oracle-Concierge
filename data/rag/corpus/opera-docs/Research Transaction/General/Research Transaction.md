# Research Transaction

**Topic**: Research Transaction
**Category**: General
**Source**: Research Transaction\General\Research Transaction.md
**Generated**: 2025-10-09T10:55:25.659Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Research Transaction

---

## Documentation Content

# Research Transaction

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/research_transaction_chkout02.htm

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
Research Transaction

To access the Research screen, right-click inside any Billing screen window to display the Quick Menu and then select Research Transactions.

Enter your search criteria and then select the Search button to locate specific transactions.

Transaction Code. Select transaction codes to locate associated postings. The default (blank) is all transaction codes.

Date From/Date To. Enter the begin and end dates to define a time frame for your search. By default, the Date From is the reservation arrival date and the Date To is the reservation departure date. A date range is useful if you need to find information about a specific transaction but you know only the approximate date when the transaction was posted.

Tran. Code Subgroup. Select transaction code subgroups that include the transactions to search. The search will find postings associated with the transaction codes belonging to the subgroups you select.

Window. By default, transactions for the Billing screen window from which the Research Transactions option was selected are displayed. To research transactions for another window, select windows available on the Billing screen.

Check Number. Enter the check number (or the part of the check number) associated with the transaction to search.

Cashier No. Select the Cashier ID associated with the postings you want to find.

Reference. Enter reference information if you want to display only transactions containing that information in the posting Reference field.  If you leave this field blank, postings meeting your other search criteria will be listed, regardless of reference. You can use the percent sign (%) to represent any characters; for example, to find references that include 03/12/07 and 03/13/07, enter 03%07. To search for references that include specific room numbers, as opposed to other numbers such as telephone numbers or check numbers, precede the room number with a pound sign (#); for example, to find all transactions involving room 324, enter #324).

Supplement. Enter supplement information if you want to display only transactions containing that information in the posting Supplement field. If you leave this field blank, postings meeting your other search criteria will be listed, regardless of supplement. You can use the percent sign (%) to represent any characters.

Include Routed Transactions. Includes the transactions that have been routed to a reservation.

Note: Any transaction that has been transferred from another room is considered a directly posted transaction and always displays.

Exclude Generates. Hides automatically populated Generates. If a Generate transaction posted manually, it is considered a directly posted transaction and is not hidden. When the CASHIERING > DEFERRED TAXES application parameter is set to Yes, this check box is hidden.
Search Results

To see all the available information fields for a transaction, highlight the transaction and use the scroll bar to view fields not currently displayed. To sort transactions by the entries in any column, click in the column header. For example, to sort the entries in a window by ascending transaction code, click on the Code column header. Also, the Date, Code, Description, Amount, and Supplement, columns can be resized by clicking and holding on the right side of the column when the double-arrow is displayed. For the Reference column, it can only be widened and cannot be made smaller than its default width of when the screen was opened. When closing and reopening the screen, columns will reset to their original size.

X. An X in this column indicates that the transaction has been selected for the Transfer or the Report action. Use the Select All / Unselect All buttons to select or un-select all transactions.

Date. Date the transaction was posted.

Code. Transaction code for the charge posted to the guest's account.

Win. Billing screen window where the posting appears.

Description. Description of the transaction code.

Amount. Amount of the posting.

Check No. Check number associated with the transaction.

Supplement. Additional information regarding the transaction, if applicable.

Reference. Reference information regarding the transaction, if applicable. If a check number is associated with the transaction, the number displays here.
Research Screen Buttons

Report. Preview, print, or create a PDF file for the Billing Journal report (finjrn_billing), filtered by the search options you have specified. When no transactions are marked with an X in the X column, all transactions displayed in the Research screen search results grid will be printed. Alternatively, you can mark in X in the X column to include only the transactions you have selected in the report.

Folio. Select at least one main transaction row to generate an information folio. When a main transaction is selected and the transaction has Generates, they follow the selected transaction into the folio for printing. If an automatically generated transaction code is marked on the Research screen, this button is not enabled. When the CASHIERING > DEFERRED TAXES application parameter is set to Yes, this button is hidden.

Note: The information displayed on the folio header is always based on the profile attached to billing window 1 and the folio generated using folio style 1 [Detailed Folio (Date)].

Edit. Display the Edit Transaction Details screen for the highlighted posting.

Transfer. Mark an X in the X column of the transactions to transfer. Then select the Transfer button to display the Transfer Type screen where you can transfer postings between windows or between rooms. (If the reservation status is Checked Out, you cannot transfer postings.)

See Also

Billing Screen
Cashier Journal
