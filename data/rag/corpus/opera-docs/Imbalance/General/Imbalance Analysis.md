# Imbalance Analysis

**Topic**: Imbalance
**Category**: General
**Source**: Imbalance\General\Imbalance Analysis.md
**Generated**: 2025-10-09T10:55:20.657Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Imbalance

---

## Documentation Content

# Imbalance Analysis

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/imbalance_analysis.htm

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
Imbalance Analysis

The Imbalance Analysis utility is primarily intended to provide the information required to investigate an out of balance report and can be very useful for verification purposes. The utility is limited to 5 years only for analysis of non-AR data. An error message appears if the user enters a start date earlier than 01/01/XX where XX is more than 5 years before the business date. If an imbalance is found in a report, you should contact your local Oracle support office. Imbalances older than 5 years are not supported. If you show no imbalances but believe your reports are incorrect, consider regenerating the report. If no imbalance is found, OPERA displays the following message: <Report Name> is in balance.

Select Utilities > Utilities > Imbalance Analysis. On the Imbalance Analysis - Log Details screen, the Log ID populates with a predefined format as BALXXXX. Enter the Log Desc as free text, and then click OK. The Imbalance Analysis - Configure Correction Codes screen opens to select the Revenue Correction Code and the Non Revenue Correction Code (if they are not already configured). The Revenue Correction Code is used for data correction.
Imbalance Analysis Screen

Property. When the OPP_MHOT OPERA Property Management Multi-Property Base add-on license code is active, select the down arrow to display the Property list of values and select the property for which the analysis should be performed.

Start Date. Enter the start date to run the imbalance analysis. Date defaults to the business date, but it cannot be equal to or greater than the current business date. When the CASHIERING > ACCOUNTS RECEIVABLES application function is inactive, the start date cannot be earlier than 5 years from the current business date.

End Date. Enter the end date to run the imbalance (maximum date range to be entered can be 180 days). Date defaults to business date, but it cannot be equal to or greater than the current business date.

Verification Type. Select Guest Ledger with Trial Balance, Package Ledger with Trial Balance, Deposit Ledger with Trial Balance, A/R Ledger with Trial Balance, Passer By, Cashiers, C/O with Balance, Invalid Transactions, Effective Package Ledger, Package Ledger with Guest Ledger, Summary of All Above, or AR Health Check.

Guest Ledger with Trial Balance. Run to verify and view the imbalance between the Guest Ledger columns in the Financial_Transactions table and the Trial_Balance table. A grid is displayed informing the user of the transaction, where the difference in figures is originating from, and the dollar amount it is for.
Package Ledger with Trial Balance. Run to verify and view the imbalance between the Package Ledger columns in the Financial_Transactions table and the Trial_Balance table. A grid is displayed informing the user of the transaction, where the difference in figures is originating from, and the dollar amount it is for.
Deposit Ledger with Trial Balance. Run to verify and view the imbalance between the Deposit Ledger column in the Financial_Transactions table and the Trial_Balance table. A grid is displayed informing the user of the transaction, where the difference in figures is originating from, and the dollar amount it is for.
A/R Ledger with Trial Balance. Run to verify and view the imbalance between the A/R Ledger columns in the Financial_Transactions table and the Trial_Balance table. A grid is displayed informing the user of the transaction, where the difference in figures is originating from, and the dollar amount it is for.
Passer By. Run to verify that all the Passer By totals in the Guest_Ledger table are equal. If there is an imbalance, the transaction is displayed along with amount difference.
Cashiers. Run to verify that all of the cashiers' transactions are equal. If an imbalance should occur, the transaction is listed along with the difference in the amount.
C/O with Balance. Run to view all the guests that have a Checked Out status and folio closed, but still have a balance with the property. Grid displays the name of the guest, Arrival and Departure dates, Reservation Status, and the remaining balance that is still owed.
Invalid Transactions. Run to view all the invalid transactions, if any should develop. A list of the transactions that are invalid is displayed, along with the amount that it is wrong.
Effective Package Ledger. Run to verify the accuracy of packages consumed by guests. A grid displays informing the Reservation and Guest ID, Arrival and Departure dates, Reservation Status, and the dollar amount difference. An Autofix button is available to attempt to fix the imbalance automatically.
Package Ledger with Guest Ledger. Checks that the Guest Ledger's wrapper transaction is equal to the amount posted in the Package Ledger for the room portion amount of the package.
Summary of All. Checks all of the options available in the list, except the AR Health Check, and provides a Send to File button. A file called <property>balance.txt is created. The file is located in the \runtimes directory in a Thick Client environment and in the \export directory in a Thin Client environment, to ensure that in a Thin Client environment you can download this file to the local PC to send to support.
AR Health Check. Runs existing AR support scripts Set_Age_Credit and Check_Balance to retrieve its results. No date ranges are available to be selected as it selects postings from day one to the point of running the imbalance check. This option also provides a Send to File button.
The following information is available on the AR Health Check screen:

FT. AR Ledger Totals from FINANCIAL_TRANSACTIONS table.
AIH-1. Totals of non-compressed and child invoices (invoices which were compressed) from AR_INVOICE_HEADER table.
AIH-2. Totals of non-compressed and master invoices from AR_INVOICE_HEADER table.
TB. AR Ledger Totals from Trial Balance.
Aging. AR Ledger Totals based on Aging parameters.
Verify Imbalance. Verifies if the item selected in the Verification Type field has an imbalance or not for a property, within a specified date range.

Repopulate Trial Balance - Daily. Repopulates the Trial Balance table for a specific date.

Repopulate Trial Balance – All Dates. Repopulates the Trial Balance table for all dates since the live date.

Fix naguestleddetail and deposit_ledger. Fixes the Guest Ledger and Guest Ledger Detail reports for the property, by finding where the data was missing in the Reservation Details table and repopulating the information.

Repopulate Folio Tax. Select this option to find the missing bill information and repopulate it into the Folio_Tax table for a specific date. This option also provides these additional options:

Missing Bills. Select to recalculate the folio tax for the missing bills of the selected date.
Select Bills. The Repopulate Folio Tax screen opens to search for specific folio records. This screen has the following search fields: Folio Number, From/To dates, Invoice Number, Room Number, and Confirmation Number. Click Repopulate to repopulate the Folio Tax table for the selected records.
Fix Invalid AR Posting. Selecting this option fixes invalid A/R postings/bills in Financial_Transactions table and repopulates the invoice into the AR_Invoice_Header for the property.

Fix DBs For Adjusted Invoices. Selecting this option fixes adjusted invoices in the database.

Log. Opens the Log Search screen to search and retrieve the previously recorded logs. Click Search to search all criteria, or enter the desired search fields to narrow the results.

OK. Verifies any imbalance. If an imbalance is identified, the case ID and the case description populate in the Case Comments field.
Summary of Imbalances Screen

Fix. Fixes the imbalances and then opens the Fixed Imbalances or Summary of All Fixed Imbalances screens showing the Resv_Name_ID, Guest Name, Arrival, Departure, Resv Status, and Difference. Click the Log button on these screens to view the fixed imbalances and click the Report button to print the log.

After the imbalances are fixed, close the Summary of Imbalances screen and click the Log button to open the Log Search screen and perform a search. After the search results show on the grid, click the Output button to show the imbalance analysis results and click the Send to File button to file and save the record.

How To'sRunning the Utility

After selecting the Utilities > Imbalance Analysis menu option, select to run the Summary of All verification type for a specific period. When the result is displayed, take a Print Screen in case this has to be sent to OPERA Support.
If an imbalance exists, write down the ledger that is shown as out of balance from running the previous step. Then run the imbalance analysis for the verification type for that particular ledger only. This shows the list of dates for which that particular ledger is out of balance and other information regarding the transactions causing the imbalance.
Run the Repopulate Trial Balance option with the appropriate property name and date of the imbalance you found in Step 2. This may need to be repeated for each day that the imbalance analysis utility showed the ledger out of balance.
Re-Run the imbalance analysis for the verification type for that particular ledger to see if the trial balance table has resolved the imbalance.
If the imbalances no longer exist, then proceed to the next ledger listed that has an imbalance and repeat Steps 2-4. Then proceed to the next step to be sure that everything is in balance. But if an imbalance still exists, then go to Step 7.
At this point if all of the ledgers are back in balance, select the option to regenerate the Trial Balance Report (new_trialbalance.rdf). You have been able to fix the imbalances with this utility and there is nothing to send to development.
If the ledgers are still out of balance after running Steps 2-4 for each out of balance ledger, then run the Summary of All option for the date (or date range) for which you have an imbalance from Step 5. Print Screen each results and send them to 3rd Level Support in development.Package Ledger Imbalances - Auto Fix Option

Run the Imbalance Analysis utility for the Package Ledger with Trial Balance verification type to list the transactions that are causing the imbalance.
Click on each transaction that is displayed one at a time. If the package imbalance can be fixed, the Auto Fix button becomes active for that transaction. Simply click this button for each transaction to fix it.
If the transaction cannot be automatically fixed, the Auto Fix button is inactive when the transaction is clicked. Select to Print Screen the list and escalate to development.Passerby Ledger Imbalances - Move to Lost IFC Option

If the INTERFACES > DEFAULT POSTING ROOM application setting value has been set and there is an imbalance in the Passer By ledger, the utility moves the postings to the Lost Interface Postings account to fix the imbalance. If a value has not been identified for the Default Posting Room application setting, then an error message is displayed. Also verify that the Lost interface Postings account is checked into the system before running the Imbalance Analysis Utility.

Run the Imbalance Analysis utility with the Summary of All verification type to list the transactions that are causing the imbalance.
Note the Passer By ledgers that are reporting an imbalance.
Then run the imbalance analysis for the Passer By verification type.
Al imbalances for Passer Bys are displayed.
Highlight the posting and select the Move to Lost IFC button.
Utility confirms that the posting has been moved successfully by displaying a message prompt.
When all passerby imbalances have been moved to the Lost Interface Account, the utility confirms that the ledger is in balance.
Then confirm that the guest ledger is in balance by running the imbalance analysis with the Guest Ledger with Trial Balance verification type.
If the utility confirms that the guest ledger is in balance, then both the Guest Ledger and Passer By ledger's have been fixed. But if a Guest Ledger is in Balance message is not displayed, then imbalances still exist. Rerun the Imbalance Analysis for the Summary of All verification type to see which imbalances still exist. Print Screen the results and escalate to development for resolution.
 Property should now see the postings that were moved by the Imbalance Analysis utility in the Lost Interface Posting account. The user then needs to decide how these postings need to be handled (i.e., adjust off, transfer to another checked in account, or a late charge). If the user can't remember what happened to these transactions that caused the imbalances, take note of the unresolved imbalances that need to be escalated to development. This assists in making sure that this type of imbalance does not occur again.Fix naguestleddetail.rdf & deposit_ledger.rdf Option

Sometimes a property may encounter a situation where the Imbalance Analysis utility shows that the tables are in balance, but the reports shows a discrepancy. In this case, the utility is correct. The following notes either help in getting the reports to match or help to determine if there is an issue for development.
Mismatch between new_trialbalance.rdf and naguestleddetail.rdf

Run the Imbalance Analysis utility with a Guest Ledger with Trial Balance verification type to see if any imbalances exist.
If an imbalance exists, run the Imbalance Analysis utility with a Summary of All verification type for that particular day and complete a Print Screen into a Word document and follow the instructions that repopulating the Trial Balance will not resolve the problem.
If the guest ledger is in balance, run the Fix naguestleddetail.rdf & deposit_ledger.rdf option from the Imbalance Analysis utility. Then regenerate the naguestleddetail.rdf report for the date that is in question.
If the reports are still discrepant, complete a Print Screen and escalate to 3rd Level Support.Mismatch between new_trialbalance.rdf and deposit_ledger.rdf

Run the Imbalance Analysis utility with a Guest ledger with trial Balance verification type to see if any imbalances exist.
If an imbalance exists, run the Imbalance Analysis utility with a Summary of All verification type for that particular day and complete a Print Screen into a Word document and follow the instructions that repopulating the Trial Balance will not resolve the problem.
If the guest ledger is in balance, run the Fix naguestleddetail.rdf & deposit_ledger.rdf option from the Imbalance Analysis utility. Then regenerate the deposit_ledger.rdf report for the date that is in question.
If the reports are still discrepant, complete a Print Screen and escalate to 3rd Level Support.
