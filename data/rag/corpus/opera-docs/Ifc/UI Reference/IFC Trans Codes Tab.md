# IFC Trans Codes Tab

**Topic**: Ifc
**Category**: UI Reference
**Source**: Ifc\UI Reference\IFC Trans Codes Tab.md
**Generated**: 2025-10-09T10:55:20.604Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Ifc

---

## Documentation Content

# IFC Trans Codes Tab

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/understanding_the_web_config_dept_codes_tabbed_area.htm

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
IFC Trans Codes Tab

The Trans Codes tabbed area allows you to configure how the interface handles posting accounts, sales itemizers, and transaction codes. By default, the Transaction Codes option button is selected.

Posting Accounts. Configure how payments are posted from the POS system.

Sales Itemizers. Configure how sales itemizers are posted from the POS system.

Transaction Codes. Configure how transaction codes are posted from the POS system.
Fields

The following fields appear regardless of whether you are working with posting accounts, sales itemizers, or transaction codes.

Cash/Credit Card Postings. Setting this value will allow you to configure the posting of cash and credit card payments from the Point of Sales (POS) system. Your selection options are:

Do not post. Selecting this option does not post to a customer account.
Post to A/C, no autobalance. Selecting this option posts a charge to the customer's account, but does not auto-balance the account. Selecting this option also activates the Posting Accounts and Transaction codes option buttons, allowing you to configure the posting account and transaction code settings.
Post to A/C autobalance. Selecting this options posts a charge to the customer's account and auto-balances the account. Selecting this option also activates the Posting Accounts and Transaction Codes option buttons, allowing you to configure the posting account and transaction code settings.
Subtotal Postings. Setting this value allows you to configure splitting of the incoming charge from the point of sales system. Your selection options are:

Do not post. Selecting this option does not post to the customer account.
Split TIP only. Selecting this option splits out the tip only. Selecting this option also activates the Posting Accounts, Sales Itemizers, and Transaction Codes option buttons, allowing you to configure the posting account and transaction code settings.
Full split. Selecting this option allows you to split incoming charges from the point of sales system to the various folios associated with the account. Selecting this option also activates the Posting Accounts, Sales Itemizers, and Transaction Codes option buttons, allowing you to configure the posting account, sales itemizers, and transaction code settings.
Difference Posting. Here you can define a separate transaction code for differences when the IFC8 program detects a difference between the total amount and the sum of the individual itemizers (Sales-, Tax, Discount itemizers, etc.) sent by the vendor.Working with Posting Accounts

Select the Posting Accounts option button to configure how payments are posted from the point of sales system.
Posting Account Grid

PM. Payment method code.

SO. Sales outlet code.

Account. The account number.

Account Desc. The account description.

Trans Code. The transaction code.

Trans Desc. The transaction description.
Creating a New Posting Account

To create a new posting account, place your cursor on a blank line in the grid, then select the New button. The Account Posting - New screen appears.

Payment Method. Enter the payment method.

Sales Outlet. Enter the sales outlet code that corresponds to where the posting was originated, for example bar, restaurant, store, etc.

Posting Type. Select the posting type.

Room Posting (ROOM)
Room, Special DC (ROOO)
Room, MGR Override (ROOL)
Room, DC + MGR Override (ROON)
Accounts Receivables (AR)
Owner Account (OWNER)
Reservation Name ID (RESVID)
PM Account (PMRT)
PM Account (No Autobalancing) (PMRT)
Membership Account (MBRS) (used with specific Membership Type)
Account. Available for the PM Account and PM Account (No Autobalancing) posting types, select the account number.

Account Desc. Auto populated with the selected Posting Type or Account selected for the PM Account Posting Type, but the account description can be modified.

Trans Code. Available for the PM Account posting type, select the transaction code.

Trans Desc. Read only field that is populated based on the Posting Type selected. But this field is available for the PM Account posting type and displays a description for the selected transaction code.
Editing an Existing Posting Account

To create a new posting account, place your cursor on a blank line in the grid, then select the Edit button. The Account Posting - Edit screen appears.

Payment Method. Enter the payment method.

Sales Outlet. Enter the sales outlet code that corresponds to where the posting was originated, for example bar, restaurant, store, etc.

Posting Type. Select the posting type.

Room Posting (ROOM)
Room, Special DC (ROOO)
Room, MGR Override (ROOL)
Room, DC + MGR Override (ROON)
Accounts Receivables (AR)
Owner Account (OWNER)
Reservation Name ID (RESVID)
PM Account (PMRT)
PM Account (No Autobalancing) (PMRT)
Account. Available for the PM Account and PM Account (No Autobalancing) posting types, select the account number.

Account Desc. Auto populated with the selected Posting Type or Account selected for the PM Account Posting Type, but the account description can be modified.

Trans Code. Available for the PM Account posting type, select the transaction code.

Trans Desc. Read only field that is populated based on the Posting Type selected. But this field is available for the PM Account posting type and displays a description for the selected transaction code.
Deleting an Existing Posting Account

To delete an existing posting account, place your cursor on the line of the account posting you want to delete, then select the Delete button.
Working With Sales Itemizers

Select the Sales Itemizers option button to configure how payments are posted from the point of sales system.
Sales Itemizers Grid
Left Grid

Code. An itemizer value abbreviation corresponding to XML attribute (ST1 for SalestItemizer1, DC1 for DiscountItemizer1, TX1 for TaxItemizer1, etc.)

Post#. A number identifying each record uniquely. There must be no gaps in the numbering. For example, a valid entry is "1, 2, 3, 4, 5, 6, 7". An invalid entry is "1, 2, 4, 5, 7", where the numbers 3 and 6 are missing.

Subtotal field. Free definable text for itemizers (i.e. Food, Bev, Misc. etc.)

Factor. The factor that the itemizer is multiplied with. The standard is 1.
Right Grid

#. Same value as the Post# column from the left grid.

Postings. Same value as Subtotal column from the left grid.
Creating a New Sales Itemizer Configuration

To create a new sales itemizer configuration, place your cursor on a blank line in the grid and select the New button. The Itemizer - New screen appears.

Itemizer Code. ST1 – ST16 (Sales Itemizer1 – Sales Itemizer16), DC1 – DC16 (Discount Itemizer 1 – Discount Itemizer16), SC1 – SC16 (Service Charge 1 – Service Charge 16).

Posting Number. A number identifying each record uniquely. There must be no gaps in the numbering. For example, a valid entry is "1, 2, 3, 4, 5, 6, 7". An invalid entry is "1, 2, 4, 5, 7", where the numbers 3 and 6 are missing.

Posting Desc. Posting description data for installers and the support team (Food, Beverage, Tobacco, misc. etc.).

Multiplication factor. The factor that the itemizer is multiplied with. The standard is 1.
Editing an Existing Sales Itemizer Configuration

To edit an existing sales itemizer configuration, place your cursor on an existing configuration in the grid, then select the Edit button. The Itemizer - Edit screen appears.

Itemizer Code. ST1 – ST16 (Sales Itemizer1 – Sales Itemizer16), DC1 – DC16 (Discount Itemizer 1 – Discount Itemizer16), SC1 – SC16 (Service Charge 1 – Service Charge 16).

Posting Number. A number identifying each record uniquely. There must be no gaps in the numbering. For example, a valid entry is "1, 2, 3, 4, 5, 6, 7". An invalid entry is "1, 2, 4, 5, 7", where the numbers 3 and 6 are missing.

Posting Desc. Posting description data for installers and support team (food, beverage, tobacco, misc., etc.).

Multiplication factor. The factor the itemizer is multiplied with. The standard is 1.
Deleting a Sales Itemizer Configuration

To delete an existing posting account, place your cursor on the line of the account posting you want to delete, then select the Delete button.
Working With Transaction Codes

Select the Transaction Codes option button to work with transaction codes. The grid to the right shows existing subtotal configuration, and the grid further to the right displays the description you have assigned to each posting number. It is advised to make the descriptions short and meaningful.

Transaction Codes. This allows you to configure the different methods for routing a charge to the different transaction codes configured in OPERA. If you select a different value, OPERA displays a message informing you that current transaction code settings will be deleted. Select the Yes button to continue. Changing this value will alter the appearance of the grid.

Number of dialed digits. Select the number of dialed digits that the call accounting system should look at for the unit charge, and/or the number of dialed digits that OPERA should look at for transactions. For example, if 4 is selected in this field and the number dialed is "1-239-555-1212", the call accounting system will only look at "1239" (the first four digits) as the unique identifier of the unit charge. OPERA will look at these same four digits as the unique identifier for transactions.

All Charges. This is where you select your default transaction code for this interface.

Note: When configuring transaction codes that will be applied to charges posted by interfaces (e.g., telephone and minibar interface postings), the IFC > POST EXCLUSIVE TAX AS ITEMIZER application parameter will only apply if the Generates Inclusive option is not selected. If the Generates Inclusive option is selected, OPERA will still generate taxes and service charges according to the generates configuration and lump the generates with the base charge. For example, if the POST EXCLUSIVE TAX AS ITEMIZER application parameter is set to Y and the transaction code assigned to the phone interface postings in Interface Configuration has the Generates Inclusive option selected, OPERA will not itemize taxes on phone postings received through the interface. See Transaction Code Configuration for details.

Minibar Charges. This is your default minibar transaction code.

Posting Grid. The posting grid is where you configure all of your transaction codes. The columns in the grid are described below:

Description. This is a description of what you are configuring. It has no value other than to quickly identify what this is to support.
SP. This is the two letter abbreviation for "Serving Period" that you are configuring.
RC. This is the two letter abbreviation for "Revenue Center" that you are configuring.
TR. Although this is not shown in the above diagram, this is the two letter abbreviation for "Terminal". If you chose to configure by terminal in the Transaction Codes field, then you would see this in the transaction codes grid.
PN. Although this is not shown in the above diagram, this is the two letter abbreviation for "Payment Number". If you chose to configure by payment number in the Transaction Codes field, this would show up next to the RC field.
UI. This is the two letter abbreviation for "User ID" for the user that is being configured.
PR. Although this is not shown in the above diagram, this is the two letter abbreviation for "Post Route". If you chose to configure by post route in the Transaction Codes field, you would see this in the transaction codes grid.
DD. Although this is not shown in the above diagram, this is the two letter abbreviation for "Dialed Digits". If you chose to configure by dialed digits in the Transaction Codes field, you would see this in the transaction codes grid.
LT. This is the two letter abbreviation for "Line Type" that you are configuring.
View TC Grid. Select this button to display a larger Posting Grid of all the Interface Transaction Codes configuration. Searching can be completed by selecting the down arrow, selecting the Transaction Code, and clicking the Search button. Existing interface transaction codes can be edited or new interface transaction codes can be added directly from within the grid.

See Also

Configuring New Interfaces
IFC Web Configuration Screen
