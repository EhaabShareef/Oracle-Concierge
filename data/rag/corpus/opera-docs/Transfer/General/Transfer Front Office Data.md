# Transfer Front Office Data

**Topic**: Transfer
**Category**: General
**Source**: Transfer\General\Transfer Front Office Data.md
**Generated**: 2025-10-09T10:55:28.193Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Transfer

---

## Documentation Content

# Transfer Front Office Data

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/transfer_front_office_data.htm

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
Transfer Front Office Data

When a guest uses the direct bill payment method, charges to the guest's folio are processed by Night Audit and made available as invoices for transfer into Accounts Receivable either automatically, if the AR > Auto Transfer Folios application function is set to Y, or manually, if the Auto Transfer Folios function is set to N (the default).

Note: The Cashiering > AR SETTLEMENT TRN CODE application setting defines the transaction code for the direct bill payment method.

When the transfer is handled manually,  the Transfer Accruals to AR screen is used. Access this screen to transfer invoices to AR by selecting AR > Transfer FO Data. Invoices can be transferred to AR daily or on any manual schedule determined by business practices at your property.

Note: The Cashiering > Bypass Cashier Login application parameter can be used to speed access to Cashiering functions for users having a cashier ID associated with their user ID. If the Cashiering > Bypass Cashier Login application parameter is set to Y, and if you have previously logged in to Cashiering and the Cashier is still open, the Cashier Login screen does not appear when subsequently accessing Cashiering functions. If Bypass Cashier Login is set to N (the default), you are prompted for a Cashier Login each time a Cashiering function is accessed.

Note: Because OVOS does not require further processing of the charges, when the Transfer Owner function is turned on in OVOS and the Transfer to Owner right-click option is selected from the Billing screen, items are directly transferred, without going through the Transfer FO Data process.

Invoices appear on the Transfer Accruals to AR screen on the business date following the business date on which Night Audit is run. For example, if a guest checks out using the direct bill payment method on 09-05, the Night Audit run on 09-05 makes the charges to his folio available on the Transfer Accruals to AR screen on 09-06.

The Transfer Accruals to AR screen is a holding area where you can review invoices before you move them to AR. For example, you may want to make sure the correct account has been billed and that the correct amounts have been charged. If any changes are required, they can be made before the information is transferred to the AR account.

Use the Edit button to access the Edit Transfer screen and transfer the invoice to an account other than the account shown in the Account Name and Account No. fields.
Use the Details button to open the Invoice Details screen for the invoice. From this screen you can edit transaction details, display the profile of the account-holder, and print a copy of the invoice. See Account Maintenance for details.
You can transfer all invoices or selected invoices at any time. Invoices that you do not choose to transfer remain listed on the Transfer Accruals to AR screen. See, Transferring Invoices to AR, below.

To print invoices, select the invoices you want to print by placing an X in the X column. If you are only printing a single invoice, you can simply highlight the invoice you want to print. Select the Print button. To print all the listed invoices, you do not need to select invoices. Simply select the Print All button.
Selected and Remaining Values

Invoices can be selected for any of the functions available on this screen by placing an X in the X column at the left side of the grid. As you mark invoices the total value of the selected invoices is shown for your reference in the Selected field in the lower part of the screen. The total value of the unselected invoices is shown in the Remaining field.
Transfer Accruals to AR Search Criteria

From Date / To Date. Use the calendar tool to select the date range of the invoices you want to display in the grid. Or, you can enter the dates manually.

Note: Invoices are not available for transfer to AR until the business date following the Night Audit on the date the direct bill payment is made.

Folio No. Enter the number of the folio you want to find.

Invoice No. Enter the number of the invoice you want to find.

Fiscal Bill No. (Available when the Cashiering > Fiscal Folio Printing and Cashiering > Display Fiscal Bill Number application parameters are set to Y.)  Enter the fiscal bill number of the folio you want to find.

Account Name. The name of the AR account to which the invoice will be transferred.

Name. The guest's name. The guest's name may be different from the payer name (the name of the AR account holder).
Transfer Accruals to AR Screen Fields

X. An X in this column indicates that the invoice has been selected for one of the functions available from this screen. Click in the X column to select the invoice. Or you can select the invoice by highlighting it and pressing the spacebar. If you are choosing only one invoice for a function, you can simply highlight the invoice without placing an X in this column.

Account Name. The name of the AR account to which the invoice will be transferred.

Account No. The AR account number.

Name. The guest's name. The guest's name may be different from the payee name (the name of the AR account holder).

Date. The date when the payment was made to direct bill.

Amount. The total amount of the direct bill payment. This is also the amount of the invoice.

Folio No.  The folio number assigned to the guest's bill.

Invoice No.  The invoice number assigned to the invoice.

Fiscal Bill No. (Available when the Cashiering > Fiscal Folio Printing and Cashiering > Display Fiscal Bill Number application parameters are set to Y.)  The fiscal bill number of the folio.
Transferring Invoices to AR

To transfer invoices to Accounts Receivable, select the invoices you want to transfer by placing an X in the X column. If you are only transferring a single invoice, you can simply highlight the invoice you want to transfer. Select the Transfer button.

To transfer all the listed invoices, you do not need to select invoices. Select the Transfer All button.

A message asks: "Are you sure?"  Select Yes to transfer the invoices to AR.

Note: The selected invoices are immediately removed from the Transfer Accruals to AR screen and moved to Accounts Receivable.
Transfer Editing an Invoice

The Account Name and Account No. fields on the Transfer Accruals to AR screen show the account to which the invoice will be added once it has been transferred to AR. To add the invoice to a different account, highlight the invoice on the Transfer Accruals to AR screen and select the Edit button. The Transfer Edit screen appears.

This screen lists all the available AR Accounts. To search for a specific account, use the search criteria to filter. Highlight your choice and select the OK button. A message asks: "Are you sure?". Select Yes to transfer the invoice to the selected AR account.

Note: The invoice is immediately removed from the Transfer Accruals to AR screen and moved to Accounts Receivable, where it is added to the selected account.

Select No if you do not want to transfer this invoice to a different account at this time. You can transfer all or a portion of the invoice to another AR account after it has been moved to AR. See AR Transfer for details.
Transfer Edit Search Criteria

Name. Enter all or the first part of the profile name to which the AR account is attached.

Number. If you are searching for a specific AR account and you know its account number, enter the number in this field.

Type. Each AR account is assigned an account type. Account types are defined in System Configuration > AR > Account Types. Some examples of possible AR account types are: CORP = Corporate, LOCAL = Local Business, CATER = Catering, TRAV = Travel Agents, and BNQT = Banquets. Selecting an account type helps you to categorize your accounts receivable accounts for searching and reporting. Select the down arrow to display the AR Account Types list of values.

Scope of Search. Select an option button to indicate how broad you want the search to be.

All. Show accounts having an open balance and accounts having a zero balance. This is the default.

Open Balance. Show accounts having an outstanding balance only.

No Balance. Show accounts having a zero balance only.
Invoice Details

On the Transfer Accruals to AR screen, select the invoices to see the billing details and select the Details button. The Invoice Details screen appears.

This screen shows the individual transactions charged to the guest. This is the same screen that appears when you select the View button from the AR Account screen. (To access the AR Account screen, select AR > Account Maintenance and select the account you are interested in.) However, when you access the Invoice Details screen from the Transfer Accruals to AR screen, the New and Adjust buttons are never available.

From this screen you can:

Edit transaction details (select the Edit button or select Edit from the right-click Quick menu).
Note: This option is not available if the AR application parameter AR_NOMODIFY_INVOICE is set to Y.

Display the profile of the account-holder (select the Profile button).
Print a copy of the invoice (select the Print button).
See Account Maintenance for details on the Invoice Details screen.

See Also

AR Transfer
Account Maintenance
