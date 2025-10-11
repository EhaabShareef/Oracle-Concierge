# Credit Bill

**Topic**: Credit
**Category**: General
**Source**: Credit\General\Credit Bill.md
**Generated**: 2025-10-09T10:55:17.351Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Credit

---

## Documentation Content

# Credit Bill

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/passby_creditbill.htm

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
Credit Bill

Once a folio has been prepared, you can associate a credit (that is, a negative posting) with it. The Credit Bill feature allows you to do this. (This feature is available when the CASHIERING > CREDIT BILL application function  is set to Y.) You may stipulate that a credit bill can be applied to a folio for only a certain number of days following the date the folio was created. To do so, indicate the number of days by using the CASHIERING > MAX CREDIT DAYS application setting. For example, to allow credit bills to be applied to folios for up to 120 days following the date when the folio is created, specify 120 as the Max Credit Days value.

Note: A folio must have been printed before the current business date in order to associate a credit bill with that folio. An exception is the case of deposits. If a folio was created on the current date for a deposit, a credit bill may be associated with the deposit folio up until the time the guest checks in.

The Credit Bill screen can be accessed from the Folio History screen (Cashiering > Cashier Functions > Folio History) by highlighting the folio to associate the credit bill with, and selecting the Credit Bill button. Or you may associate a credit bill with a folio from the guest's Billing screen's Billing Options menu (Cashiering > Billing).

The following guidelines control whether a credit bill may be associated with a folio:

You may only prepare a credit bill for up to the remaining amount on the original folio.
A credit bill cannot be associated with another credit bill.
You may only prepare a credit bill for up to the amount remaining on the folio. For example, if you have a folio for 100.00 and you have already created a credit bill for 20.00, then you can only create a credit bill for 80.00 for that folio.
A credit bill cannot be applied to a voided bill.
A credit bill cannot be applied to a bill for which all or part of payment was direct bill.
When attempting to create a credit bill after making certain posting, closing the transaction posting screen via the X on the right hand top corner of window or using the CTRL+Q to close this window, a message that 'All the postings on this bill will be lost' is displayed and the postings are rolled back since the user did not complete the credit bill process correctly. No folio is generated when the transaction posting screen is closed in this situation.
Provide the following information on the Credit Bill screen.

Name. The guest name on the folio.

Market Code. Select the down arrow to choose the market code to be associated with this credit bill.

Source Code. Select the down arrow to choose the source code to be associated with this credit bill.

Room Class. Select the down arrow to choose the room class to be associated with this credit bill.

When you select the OK button, the Transaction Posting screen appears. Select the transaction code and enter a posting amount. A credit bill posting amount must be negative.

Notes:

When the CASHIERING > ADVANCED DEPOSIT HANDLING application setting is defined to Generate a Deposit Folio, transaction codes that are configured as Paid Out will not be available for selection when posting to a Credit Bill.

If the CASHIERING > COLLECTING AGENT TAXES application function is set to Y, collecting agent taxes will be included in the credit bill amount.

Close the Transaction posting screen to create the credit bill.

Notes:

When Previewing or Printing a Credit Bill from Folio History, OPERA looks to use the Passerby Folio. This is due to Credit Bills being associated with profiles and not with resv_name_id's.

By using the screen painter feature, you may add an associated bill number  field to the credit bill report in order to show the original folio number.

When payment is made with an EFT Credit Card, the Folio Number, Folio Type, and Queue Name details are also populated with all of the other credit card settlement details in the CR_CARD_SETTLE table.
Credit Bill Folio Header

When configured and the Credit Bill is generated, the associated Fiscal Bill number and the generation date/time information displays on the Credit Bill Folio Header. This information is stored in the FOLIO_TAX table and added on the xml generated when a Credit Bill is issued. For this functionality, the CASHIERING > FISCAL FOLIO PRINTING application parameter must be active, and the Folio Print Tasks must be configured for Credit folio by performing the following steps.

On the Folio Print Tasks - Edit screen, click the Layout button.
On the Folio XML Layout screen, click New.
On the New - Folio XML Layout screen, click the Column Name field drop-down arrow.
On the List of Columns screen, the following elements can be added individually on the Folio Header to display the associated fiscal bill information on the Credit Bill:
ASSOCIATED_FISCAL_BILL_DATE
ASSOCIATED_BILL_NO
ASSOCIATED_FISCAL_BILL_TIME
After the columns are selected, the table names display on the Folio XML Layout screen under Folio Header > Document Info. When the Credit Bill is generated, the requested information is printed on the Credit Bill Folio Header for the associated folio.
