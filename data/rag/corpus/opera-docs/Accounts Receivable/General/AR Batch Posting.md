# AR Batch Posting

**Topic**: Accounts Receivable
**Category**: General
**Source**: Accounts Receivable\General\AR Batch Posting.md
**Generated**: 2025-10-09T10:55:13.498Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Accounts Receivable

---

## Documentation Content

# AR Batch Posting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/ar_batch_posting_1.htm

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
AR Batch Posting

Accounts Receivable Batch posting allows you to simultaneously post a one-time charge to multiple individually selected AR Accounts. For example, AR batch postings are useful if you want to charge each member in a group for baggage handling or a nominal fee for an internet connection. This feature is only available when the application functions CASHIERING > ACCOUNTS RECEIVABLES and CASHIERING > FIXED CHARGES are active and the AR > POST AR CHARGE permission has been granted. Select AR > Batch Postings to display the AR Batch Postings screen.
AR Batch Postings Screen

This screen allows you to designate a one time charge to be posted and to whom the transaction will be billed.

Trn. Code. Select the down arrow to choose the transaction code for charge you want to post.

Article. This field only displays when a transaction code configured with articles is selected. Otherwise this field remains in the default disabled state. Articles are individual items that can be sold individually but still grouped with other items in one transaction code, such as minibar items. See Articles for more details.

Amount. Enter the numeric value of the charge to be posted.

Account Type. Select the down arrow to go to the Account Types LOV. Select the preconfigured account types from the list of values. The account types you choose will determine which accounts are displayed when you select account numbers.

Account Number. Select the down arrow to display the Account LOV. The accounts shown are filtered by the account types selected in the Account Type field, if any. Select the accounts to make the posting to.

Supplement. Enter supplementary text regarding this batch posting. The information entered here is displayed in the Reference field on the guest Billing screen. An entry is required in this field when posting negative amounts.

Reference. Enter a reference comment in this field.

Override Credit Limit. The maximum amount of credit available to this account or credit limit (if one exists) that can be set as a default with the application parameter setting AR > GLOBAL CREDIT LIMIT, can be overridden when this check-box is selected.

Note: When calculating whether, or not, this posting will exceed the credit limit of an AR account, only the amount in the amount field is considered. No taxes or generates are used for this calculation.

Include Accounts with Same Number. Available when the CASHIERING > ALLOW DUPLICATE AR NUMBERS application parameter is set to Y. When posting a charge using the AR Batch Postings option:

If the user selects an account number from the LOV that is assigned to multiple AR accounts and selects the Include Accounts with Same Number check box, then posting will be made to all the accounts with this AR number.
If the user selects an account number from the LOV and does NOT select the Include Accounts with Same Number check box, then the posting will be made only to that particular account.
If the user enters an account number that is assigned to multiple AR accounts in the Account Number field instead of selecting it from the LOV and the Include Accounts with Same Number check box is NOT checked, then a prompt will appear "Multiple accounts with the same Account Number exist. Posting will be done to all accounts. Do you want to continue?" If the user selects Yes, posting will be made to all the accounts with this AR number. If the user selects No, then the user will have to go the Account Number LOV and select the accounts to be posted to.
Note: When the CASHIERING > ALLOW DUPLICATE AR NUMBERS application parameter is set to Y, the Account Number multi select LOV is sorted on the Account No. field. If the parameter is set to N, then by default the LOV will be sorted by Account Name.

Progress Bar. The progress bar displays the advancement (in percentage) of the batch posting. When the posting is completed you are prompted to view the posting details with a confirmation screen. Select Yes to display the Posting Detail screen, or No to return to the AR Batch Postings screen. See Creating and Editing an Account for more details.
Posting Details

The Posting Details screen provides you with a record of the posting transaction or transactions and their associated status'. The details on this screen are listed below.

Account Number. The account number or numbers that were processed in the batch posting.

Account Name. The account name or names that were processed in the batch posting.

Balance. The balance on the account that was processed in the batch posting.

OK. An X appears in the OK column if the posting was completed successfully. Otherwise this column remains blank.

See Also

Account Maintenance
AR Options
Fixed Charges
Posting History
