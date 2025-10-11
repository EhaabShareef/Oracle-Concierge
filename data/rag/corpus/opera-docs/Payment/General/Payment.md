# Payment

**Topic**: Payment
**Category**: General
**Source**: Payment\General\Payment.md
**Generated**: 2025-10-09T10:55:23.859Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Payment

---

## Documentation Content

# Payment

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/payment_1.htm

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
Payment

The Payment screen is displayed whenever you are processing a payment. For example, the payment screen appears when you select the Settlement, Check Out, or Payment buttons from the Billing screen. It appears when you are checking a guest in if the reservation payment type is flagged Prompt at CI (see Payment Types for details). It also appears when you are posting reservation deposits, automatic deposits, a payment to an AR account, a payment for a Passer By, a credit (if your country allows credit bills), and so on.

Note: When working from the Billing screen, the Payment screen is not displayed unless the active Billing screen window has a non-zero balance. A non-zero balance means that the guest owes monies (i.e., the guest has a positive balance).

When the IFC > CREDIT CARD PROMPT is set to Always and right when the payment screen is displayed, a message prompt asking to swipe the guest's credit card is automatically displayed. Selecting Yes will blank out the Credit Card No. and Exp. Dt. fields, and selecting No will leave the auto-populated information in the fields. And if the IFC > CREDIT CARD PROMPT application setting has a value PROMPT, then a message to swipe the Credit card is prompted only when the amount being charged to the card is more than the existing authorization on the selected card or if an authorization is being requested for the 1st time on a credit card or there is no existing authorization for a credit card.

Payment Screen Fields

The Payment screen displays the following fields, depending on the method of payment:

Payment Code. The payment method specified on the guest's reservation appears here by default. However, you can select a new payment method. Select the down arrow or press [F9] to choose another payment method from the list of values. Alternatively, you can type in the payment method description (or the first unique part of that description), or the payment method transaction code. The actual transaction code is displayed in the Payment Code field unless a Display Code has been configured, then it is displayed here (see Transaction Codes for details). An advantage of configuring Display Codes for transaction codes that are associated to a specific payment type, is that a payment method can be selected from the list of Payment Method buttons that are displayed on the right side of the Payment screen. These buttons will have logos on them (i.e., cash, check, credit card logos) once the transaction code has an associated credit card code defined and only specific major credit card logos (American Express, Visa, Master Card, JCB, Discover, Diners, UnionPay) are available.

Note: Users with permissions to make payments for reservations or take deposits can select an LP (Loyalty Points Redemption) payment type when configured. This payment method requires specific functionality and support on the CCW Vendor side. The Amount field and Reference No. field are displayed and to be populated with the total loyalty points redeemed and the number that is retrieved beforehand from a reader device (where the actual point redemption was completed). When clicking on Post on the Payment screen (or OK on the Deposits screen), a message is triggered to the CCW Vendor to validate the loyalty points and Reference No. of the redemption that will apply to the folio. (The request message is a CPPayOnly transaction with the additional three tags of ConfirmationNumber, MembershipNumber, and ReferenceNumber.)

 Show Me

Note: For the UnionPay logo to be displayed, the Display Code on the Transaction Code Setup screen must have a value of CUP and IFC CC Type as ZZ on the Payment Types Configuration screen.

If a payment method with another credit card code is configured and has a display code, then the button is still displayed with just the display code and no logo. And if a credit card payment type is configured as 1 for EFT and 1 for Manual using the same credit card code, then the same logo is displayed for both payment types. So it is recommended to differentiate between the two payment methods with two unique display codes (e.g., VISA and MVISA). But if no Display Codes are configured, then these buttons are not displayed and the Payment Code needs to be selected from the drop down list.

Options typically include:

Cash
Check
Credit Cards. Select the payment code for the specific type of credit card the guest is using. If you select a credit card payment type and the guest has a credit card number of that type attached to their reservation, you can choose the credit card number from the list that appears, or close the list and enter a different credit card number.
Direct Bill (transfer charges to an Accounts Receivable account).  (See Check Out - Direct Bill for details.)
(Payment types are configured in Configuration > Cashiering > Payment Types.)

When the MEMBERSHIP > COURTESY CARD HANDLING application parameter is active and the MEMBERSHIP > PAYMENT TYPES BY MEMBERSHIP TYPES parameter is N, depending on how a payment type is configured to calculate membership points, the user may be asked if membership points are to be calculated for the payment (See Payment Types for details). For example, if Cash is set up as "Prompt User" for calculating membership points, then a payment with payment code "Cash" would prompt a display message "Do you want to calculate points for this payment?" But if Check is set for "Always" then a payment made with the Check payment code would not have a message display as it would automatically calculate the membership points.

Note: When the credit card payment method is specified on the guest's reservation, the credit card number and expiration date appear on the Payment screen by default. If you  select a different payment method (for example, if you select Cash to view the amount in a different currency) then re-select the credit card payment method, the credit card information will re-populate.

Note: The transaction code setup (Configuration > Cashiering > Codes > Transaction Codes) includes options that determine which payment transaction codes are available depending on the situation where the payment is being made (e.g., AR, deposit, Billing screen windows 1-8, Billing screen comp windows (101- 108), etc.)

Currency. The currency code for the currency the guest is using to pay the account. The local currency for this property is shown by default. The description of the currency code displays to the right of the field. For cash or check payments you can select a new currency from the Currency list of values. To display the LOV, select the down arrow or press [F9]. Other payment types typically include bank transfers or non-credit card types. For payment methods other than cash or check, or if the CASHIERING > FOREIGN CURRENCY HANDLING application function is inactive at this property, this field cannot be changed.

Note: Each currency is displayed in its own decimal format (see Foreign Currency Code configuration for details).

Here is an example of an exchange calculation with commission: Assume the guest must pay 100 USD (local currency) and wants to pay in BMD. (This is a Buy transaction since foreign currency, the BMD, is being bought by the hotel.) How many BMD must be paid if the Buy exchange rate is 1.00 and the Buy commission is 2%?  The amount the guest must pay is 102.04 BMD. Here is the math (hint: 100 BMD = 98 USD considering the 2% commission):

(amount/exchange rate)/(1-(commission percent/100)) = amount in foreign currency that must be paid
(100USD/1)/(1 - (.02))
100/0.98 = 102.04 BMD

Amount. Enter the amount of the payment. By default, the amount shown is the total for the active Billing screen window.

Note: During check-in, when the RESERVATIONS > CASHIERING FLOW AT CHECKIN / DURING STAY application setting is set to Payment and the CASHIERING > EXCLUDE RATE FROM AUTH BASED ON ROUTING application parameter is set to Y, if a reservation has room routing or window routing instructions for the Lodging transaction code, the amount shown in the Amount field on the Payment screen will exclude the routed charges. This is regardless of the payment method associated with the reservation.

Note: When the RESERVATIONS > CASHIERING FLOW AT CHECKIN/DURING STAY application setting is set to Force Payment and routing instructions have been applied to the reservations, then the reservation that the charges are being routed to will include these charges in the Amount field. And for the reservation that is having its charges routed, these charges will not be included in the Amount field.

The transaction codes associated with payment types can have a minimum and/or a maximum posting amount configured (see Transaction Codes for details). If a minimum is set and if this amount is not at least equal to the minimum, a warning message appears: "The Minimum Posting Amount for <Transaction Code> is <minimum amount>. Are you sure?" If a maximum is set and this amount exceeds the maximum, a warning message appears: "The Maximum Posting Amount for <Transaction Code> is <maximum amount>. Are you sure?"

If the guest is paying with a different currency than the property's default currency, the exchange rate details automatically populate this box. The box displays the amount in the foreign currency divided by the current exchange rate and the total in the local currency. The net-exchange rate is the divisor value (exchange rate including the buy or sell exchange commission) and can change based on the foreign currency entered in the Amount field. This is because the currency exchange commission is being factored into the net-exchange rate. The Exchange Date and Time when the transaction occurred is displayed at the end. This field is view only.

Note: Rates and other amounts expressed in the currencies of certain countries can involve strings of up to 16 digits. Due to space limitations, these strings can't be easily accommodated by OPERA screens and reports. When the Currency Divisor feature is activated, the property can set a divisor of either one thousand (1000) or one million (1,000,000) through GENERAL > CURRENCY DIVISOR VALUE application setting. When the currency divisor is active, an (M) for million or (K) for thousand, depending on the parameter setting chosen, follows the currency code. For example, assume the rate amount is 155000000.  If the currency divisor is set to one million, the Rate Query screen would show 15.5. The (M) indicator would appear following the currency code.

The entry in the Amount field cannot be zero. However, you can enter a negative number to credit the guest's account. When a negative number is entered, the Reference field becomes mandatory and at least a 6 character reference must be entered when the CASHIERING > MANDATORY REFERENCE FOR NEGATIVE PAYMENT application parameter is set to Y for any payment type, including credit cards. But, the Reference field is also mandatory for a negative credit card payment when the CASHIERING > CREDIT CARD REBATE VALIDATION application parameter is set to Y.

Note: The Cashiering > Post Negative Amounts in Cashiering and AR permission controls your ability to post negative payment amounts in the Cashiering and AR areas.

Note: See Nights below for information on calculation of the default amount that may apply when the Payment screen appears at check in.

Note: The amount is subject to rounding when the CASHIERING > ROUNDING FACTOR application parameter is set to Y. See Rounding Factors for details.

Cash Settlement with Calculate Change Due Parameter

When the CASHIERING > CALCULATE CHANGE DUE application parameter is set to Y, the guest has a payment method of CASH, and the guest is ready to settle their bill, the Amount Received and Amount Due fields will be displayed on the Payment screen.

Amount Received. The default amount displayed in this field is equal to the Amount Due. But the user can override this amount by manually entering a new amount into the field.

Amount Due. This view only field displays the total amount that is due for the guest to pay for the billing window being settled.

Once the Post button has been selected, then one of the following will occur based on the amount entered into the Amount Received field:

1. If the amount in the Amount Received field is less than the Amount Due field, then the amount in the Amount Received field will be applied to the guest folio and payment screen will refresh and amount received and amount due will display the remaining balance.

2. If the amount in the amount Received field is equal to the amount in the Amount Due field, then this amount will be applied to the guest folio.

3. If the amount in the Amount Received field is greater than the amount in the Amount Due field, then the following message prompt is displayed showing the amount that needs to be returned to the guest: 'Change Due Amount'. Select OK to continue with the settlement.

Nights.  Available only at check in when the payment type is flagged Prompt at CI (see Payment Types for details) and the RESERVATIONS > CASHIERING PROMPT/FLOW AT CHECKIN application setting is set to Payment. By default, this field shows the number of room nights used to calculate the credit card authorization amount which is shown by default in the Amount field. The credit card authorization rule is selected as follows:

OPERA chooses the credit card authorization rule that is configured for the reservation type and source code that are associated with the reservation.

If no match is found, the default credit card authorization rule for the property is selected.

See Credit Card Authorization rules for details.

The number of nights can be changed manually if, for example, the reservation was for 3 room nights but the applicable authorization rule prompts for only 1 room night.  In this case, you could enter a maximum of 3 nights into the Nights field and the Amount value would automatically recalculate based on the new number of nights. You cannot enter a number of room nights greater than the number of nights specified by the reservation. However, the Amount value can be manually edited without restriction.

 Show Me

Surcharge Fees

When the CASHIERING > CREDIT CARD TRANSACTION SURCHARGE application parameter is set to Y, then credit card fees can automatically be added to the guests folio for specific credit cards, if the payment being made with the credit card is equal to or greater than the amount set for the Surcharge Threshold established in the configuration of the Credit Card Payment Type. See Payment Types for details.

CC Surcharge. The percentage amount that will be added to the amount that is being paid for by the credit card. For example, if there is a 5% credit card surcharge and the guest is making a payment of $100.00, then the total amount would be $105.00 that would be charged to the credit card.

Apply CC Surcharge. Selected by default, the credit card surcharge will be applied to the amount. De-select the check box to remove the credit card surcharge from the amount to be paid. This field will not be available to be changed if the user has not been granted the Cashiering > Unapply CC Surcharge permission.

Total Amount. Total amount that will be applied to the credit card, including the credit card surcharge that has been applied.

Cash Surcharge. Either a percentage or a flat amount based on the surcharge configuration is added to the total amount that is being paid for in cash.

Apply Cash Surcharge. When the CASHIERING > UNAPPLY CASH SURCHARGE permission is granted, users can check or uncheck this check box; otherwise, it is checked by default and grayed out.

Reference. Enter any reference information relevant to the payment being entered. This field becomes mandatory and at least a 6 character reference must be entered when the CASHIERING > MANDATORY REFERENCE FOR NEGATIVE PAYMENT application parameter is set to Y and a negative payment amount is entered for any payment type, including credit cards. But, this field is also mandatory for a negative credit card payment when the CASHIERING > CREDIT CARD REBATE VALIDATION application parameter is set to Y.

Supplement. (Direct bill payment method only.) Enter a comment relevant to the payment being entered.

Credit Card No. For credit card payments, enter the credit card number. The default is the credit card number provided on the guest's reservation. You can enter a different credit card number, if you want. OPERA verifies that the number you enter is valid. (If the guest wants to divide payment between two or more credit cards, Post each credit card number and amount  as a separate payment transaction.) When the credit card icon displays at the end of the field, the Credit Card Vault functionality is active. See Credit Card Vault for details.

Note: If the guest makes a payment using a credit card, the Credit Card Authorization dialog box displays, showing you of the approval code, authorized amount, etc. See Payment by Credit Card, below, for details.

Note: For security reasons, if a credit card is swiped with the cursor in this field, the information associated with the credit card is displayed as a series of asterisks. This is also true if you manually type a credit card number beginning with a % sign (e.g., %9238...). The asterisks will resolve to the masked credit card number. For users that are granted the RESERVATION > CREDIT CARD INFORMATION VIEW permission, they can double-click on the masked credit card number to display it. When this action is completed, an entry is logged into the User Log recording the user ID, date & time, action performed, etc. See User Log Activity for details.

Note: If the payment method is CP, or if the credit card has been configured as Chip & PIN Enabled in Credit Cards Functionality setup, the credit card number and expiration date do not have to be entered; the credit card number and expiration date will be returned from the interface. (See Chip & PIN for additional details.)

Expiration Date. For credit card payments, enter the credit card expiration month and year. The default is the credit card expiration date provided on the guest's reservation. If the expiration date is changed from the default auto-populated from the reservation, the expiration date will be updated in the OPERA database and the new expiration date will be displayed on the reservation and elsewhere in OPERA. For users that are granted the RESERVATION > CREDIT CARD INFORMATION VIEW permission, the expiration date is displayed, not masked.

Note: The credit card expiration date validation process displays a "credit card expiration date is not valid" message if the last day of the month in which the credit card expires is prior to today's business date. For example, if today's business date is July 15, 2008, and the credit card expiration date is 07/08, the last day of July (July 31) is not prior to today's business date, so no message appears. If, however, today's date is August 1, 2008, the last day of the month in which the credit card expires is prior to today's date, the message will appear.

Card Present. Available when the Card Present Flag is selected in the Credit Card Interface Configuration on the IFC General Tab. This check box indicates if a credit card is present at the time of the payment. When checked, it provides an indicator to the Credit Card Vendor that a card is present and allows the vendor to follow a different process. The credit card processor may charge a different processing fee based on whether the credit card is present or not.

When the IFC > PAYMENT SERVICES DIRECTIVE (PSD2) parameter is set to Y, this check box will only be selected when a card is inserted/swiped in a credit card terminal.

When a user manually enters a credit card in the Credit Card No. field, the card is added to the reservation as Card Not Present (MOTO). After the card has been entered and a token has been received (if Credit Card Vault is active), a "Credit card was manually entered" message appears and the Card Present flag is deselected.

Installments. When the Activate Installments option is selected on the Credit Cards Functionality setup, the Installments field appears. Enter the number of installments (up to a maximum number set on the Credit Cards Functionality Setup screen) that can be used for this payment.

See the AR Account Maintenance help topic in the Applying Payments section for a description of the AR Payment Options.
Payments using Membership Award Points

If you are posting a payment for a profile with a membership type that has "FT Payment" configured for its award type, the profile can opt to use membership points to pay for all or part of the bill. For this option to be available when the Payment button is selected from the Billing Screen, FT Payment must be configured as the award that the award code is based on. See Membership Awards for more information.

In PMS, you will need to configure the web service to enable membership points to be fetched from an external system. In this case, the external system will be ORS. See External Database Setup for more information.

When membership points are available for payment, the Membership Award Payment screen displays these points and allows them to be redeemed and applied towards the balance of the guest's bill. However, the membership must be a primary membership and the member must have a points balance equal to or greater than the bill amount.

When the Payment button is selected from the Billing Screen, the Membership Award Payment screen will open. This screen will display the following information for the member: Membership Type, Membership Level, Card Number, Points Available, Maximum Points to Pay, Bill Amount, Maximum Amount Allowed, and the Award Type. You can choose the award type you want to redeem for the member as well as choose to redeem the award as points.

When OK is selected from the Membership Award Payment screen, a request will be sent synchronously through OXI to create an award for the member. An award will be issued to the member allowing payment using membership points, and an Award Voucher Number is displayed in a message screen.
Printing Receipts

The following fields control printing of payment receipts:

Copies of Receipt. The CASHIERING > PRINT RECEIPT application setting determines the options available to you for printing receipts. The number of copies defaults to the number that is setup for the receipt in Configuration > Setup > Report Setup > Reports (See Report Setup for details). The settings are:

Always - (This is the default.) Always create and print a receipt. The Copies of Receipt field allows you to specify the number of copies of the receipt you want to print. The default is 1. When you select the Post button, the payment is posted and receipts are printed.
Note: If the CASHIERING > PRINT RECEIPT application setting is set to Always, a payment receipt will not be generated for payments made to the direct bill Payment Code (that is, payments associated with the transaction code specified by the CASHIERING > AR SETTLEMENT TRN CODE application setting).

Ask To Print - You have the option of printing or not printing a receipt. To print one or receipts, enter the number of copies in the Copies of Receipt field. The default is 1. When you select the Post button, you will be prompted to indicate whether you want to print a receipt. The payment will be posted and, if you responded Yes to the Print prompt, receipts will be printed.
Do Not Print - Never print a receipt. The Copies of Receipt field will not appear on the screen. When you select the Post button, the payment is posted but no receipt is printed.
Note: Payment receipts can be printed in the guest's language as specified on the guest's profile if the GENERAL > PROFILE LANGUAGE application function is set to Y. You must also have set up payment receipt reports in the appropriate languages and associated each with a language (see Configuration > Setup > Report Setup).
Printing Folios

Note: When the GENERAL > PROFILE LANGUAGE application function is set to Y, if the folio does not exist for the Language that is attached to guest profile, then the following error message is displayed and the printing is stopped: 'Folio has not been configured in language Xxxx* for Window 1."

When the GENERAL > PROFILE LANGUAGE application function is set to N, then the report will continue processing the printing using the Language configured for the property.

Print Folio. The CASHIERING > FOLIO PRINTING (1-8) application setting determines the options available to you for printing folios upon Settlement (e.g., Advance Bill, Early Departure, Interim Bill) and Check Out from the Billing screen. The settings are:

Always - (This is the default.) Always create and print a folio. The Print Folio check box appears on the Payment screen and is selected and grayed out so that it cannot be un-selected. When you select the Post button, the payment is posted and the folio is printed.
Yes - You have the option to print or not to print the folio. The Print Folio check box appears on the Payment screen and is selected by default, but you can un-check the check box if you do not want to print the folio. When you select the Post button, the payment is posted and, if you selected the Print Folio check box, the folio is printed.
Note: When the Cashiering > Permanent Folio Storage application parameter is set to Y, the Cashiering>Folio Printing application setting is set to ALWAYS, and a folio is generated. An exact copy of the folio that is generated is stored in a subfolder of the Export folder at a location, for example D:\micros\opera\export\<schema_name>\<resort>\folios\<business date>, and will be titled by either the business date or the file name convention that was configured by the Cashiering>Permanent Folio Storage File Name Format application setting when the folio was generated and an internally generated FOLIO_ATTACHMENT_LINK_ID will always be added to the end of the file name to ensure that the file name is unique. But if the Cashiering > Folio Printing application is set to YES, then when the folio is printed, emailed, or faxed at the time of generation, it will be stored. If the Cashiering > Folio Printing application is set to NO, then the folio will not be stored.

No - You have the option to print or not to print the folio. The Print Folio check box appears on the Payment screen and is un-selected by default, but you can select the check box to print the folio. When you select the Post button, the payment is posted and, if you selected the Print Folio check box, the folio is printed.
Note: If the CASHIERING > FOLIO PRINTING (1-8) application setting is set to N, OPERA automatically turns off the CASHIERING > GENERATE ZERO BILL  application parameter if it was set to Y. Generate Zero Bill cannot be set to Y if Folio Printing (1-8) is set to N.

Note: When folios are printed, the number of copies printed is determined by the number of copies configured for the folio in Report Setup/Customizing Reports.

Note: The Print Folio check box is not available when using the Payment screen to process payments from the AR Account Maintenance screen and the AR Transaction Search screen.

When the OPP_GCA Comp Accounting and Gaming license is active, the COMP ACCOUNTING > FOLIO PRINTING (101-108) application setting (for windows 101 - 108 of the Billing screen) functions as above when the COMP ACCOUNTING > AUTO SETTLE COMP FOLIO application function is set to N. When the COMP ACCOUNTING > AUTO SETTLE COMP FOLIO application function is set to Y, the following behavior applies upon settlement (e.g., Advance Bill) and Check Out from the Billing screen:

Always - The Payment screen is not displayed. The folio is printed automatically for comp windows.
No - The Payment screen is not displayed. The folio is not printed for comp windows.
Yes - The Payment screen is not displayed. The folio is printed automatically for comp windows.Emailing Folios

Email Folio. The CASHIERING > FOLIO EMAILING application setting determines the options available to you for emailing folios upon Settlement (e.g., Advance Bill, Early Departure, Interim Bill) and Check Out from the Billing screen. (The Email Folio option will not be available on the Payment screen when you are simply making a payment.) The settings are:

Yes - The Email Folio check box appears on the Payment screen and is checked by default. (The Email Folio check box will only be enabled if the Allow Email check box is checked against the billed profile).
No - The Email Folio check box appears on the Payment screen and is unchecked by default.
Never - (Default) The Email Folio check box is hidden on the Payment screen.
When this check box is selected, the e-mail address field appears to the right. Clicking the down arrow displays the Email Destination(s) screen. All the profiles associated with the reservation or any of the billing windows, along with any accompanying guests, are listed with their respective Primary e-mail addresses. The first row is the profile of the Payee. If the primary e-mail address was already populated on the Payment screen, then the corresponding check box will automatically be checked. Any other profile not associated with a reservation in any way, and e-mail address from that profile, can be attached from the last empty record. Select the desired check boxes to e-mail a folio to multiple e-mail addresses. None of the profile records can be deleted from this screen; if any profile needs to be excluded from e-mail, then ensure that the corresponding check box is unchecked. Upon selecting OK, you will return to the Payment screen, and upon Post and successful payment posting, the folio will be e-mailed to all the profiles/e-mail addresses where the check box was checked.

Note: When the RESERVATIONS > FOLIO EMAIL PER WINDOW application parameter is set to Y and the EFolio check box is selected for the Billing Window on the Multiple Methods of Payment Per Reservation screen, then the Email Folio check box is automatically selected and the email address field is automatically populated with the email address selected in the To Email column for the Billing Window.

When the reservation is for an individual profile-type and the Allow Email check box is selected on the profile (this field can be screen painted on the Profile screen), the primary email address for the profile (if one has been specified) auto-populates in this field. Otherwise, the email address field is blank.

To select another email address for the folio, or to enter a new email address (and add it to the profile), select the down arrow on the email address field. The Delivery Information screen appears.

Select the Post button to post the payment and email the folio.

Note: The CASHIERING > FOLIO EMAILING application setting is not available when the CASHIERING > FOLIO COPY LEGEND application parameter is set to Y; therefore, this functionality of emailing the folio at the time of settlement, will not be available. Stream printing must be enabled in order to use the Folio Emailing feature.

Note: If both Email Folio and Print Folio are selected, the folio will be printed as usual in addition to being e-mailed. If the Email Folio check box is selected, but no e-mail address is specified, the following message appears: "No email address specified" and settlement will not proceed (even if Print Folio is selected).

Note: The email delivery method for Billing must be properly configured in order to use this feature. See Delivery Method Maintenance for details. In the event the email delivery errors out, settlement will continue and the folio will not be emailed. You can email the folio from Cashiering > Folio History.

Note: The Folio Emailing at settlement feature does not impact the ability to email folios from the Folio Options screen.

Payment Screen Buttons

ESign. Available when the OPP_OSSC Electronic Signature Capture add-on license is active, the GENERAL > ELECTRONIC SIGNATURE CAPTURE application parameter is set to Y, and a value has been configured for the GENERAL > DEFAULT ELECTRONIC PAYMENT RECEIPT application setting, select the button to capture an electronic signature on payment receipt. See Electronic Signature Capture for details.

Note: The ESign button is not available when the Payment screen is accessed from Accounts Receivables, Cross Property postings, or the Post It screen.

Post. Post the payment to the guest account. The receipt and/or folio is then sent to the printer that has the associated print tasks configured. When printing folios, if there are multiple folio windows for the guest, OPERA asks if you would like to continue with the next folio. As you post a payment for each window, the payment transaction is listed in the corresponding window.

Redemption. Click this button to open the Comp Balance screen that displays the code and the $ value that can be redeemed if the guest wants to use their earned points/dollars from their player account against their folio balance (windows 1-8). This button is available when the following criteria is met:

The Payment screen is opened from Cashiering > Billing or Cashiering > Quick Check Out.
The reservation has the PTS membership attached.
The Comp Accounting license is active.
The Folio No Reprint parameter is active.
The PTS membership type is defined in the application setting and matches the membership type on the reservation.
The payment amount is not less than 0.00 (i.e., negative payment / refund).
The currency code on the payment is the same as the local currency.
Open Folio and reservations with Post Stay charge privilege.
No Show and Canceled reservations that have a balance on the billing window.
On the Comp Balance screen, in the Amount to Apply column, enter how much of the available amount to post for the current folio window. The Amount Due shows the amount that still needs to be paid after entering the amount to apply for any of the buckets. The Bucket Redemption transaction code and the amount entered are recorded in the User Activity Log and Posting History screen when applicable.

Notes: To reverse bucket redemption payment postings, use the right-click menu option Reverse Bucket Redemption. This is available when the COMP ACCOUNTING > REVERSE BUCKET REDEMPTION permission is granted. Enter a reason on the Deletion Reason screen that opens. The payment can be reversed only on the same business date that it is posted, and this activity is logged in the Posting History.
Bucket Redemption Configuration

To set up bucket redemption, select Configuration > Comp Accounting > Bucket Redemption > New. The Bucket Redemption screen appears.

Code. The bucket redemption code.

Description. A description of the bucket redemption code.

Transaction Code. Select a payment type transaction code. This LOV displays only these payment types:

Marked as Others.
Marked as Cashier Payment 1-8.
Not marked for Deposit, AR, Comp Payments, or Paid out.
Not configured to be used on a reservation (i.e., the Reservation check box on the Payment Type screen is unchecked.Payment by Credit Card

To make a payment on a bill using the guest's credit card, the credit card Payment Code must be selected and the guest's Credit Card Number and Expiration Date must be entered in the appropriate fields.

Note:

When payment is made with an EFT Credit Card, the Folio Number, Folio Type, and Queue Name details are also populated with all of the other credit card settlement details in the CR_CARD_SETTLE table.

When the IFC > CREDIT CARD PROMPT application setting is set to Always, you will then be prompted to swipe the credit card and the authorization will begin. But when you select Post and the IFC > CREDIT CARD PROMPT application setting is set to Prompt, the swipe the credit card prompt will only be displayed when an authorization no longer exists for this credit card, the credit cards previous authorization was for less than the amount being settled, or this is the first authorization for this credit card.

The Electronic Funds Transfer (EFT) interface will contact the credit card company for approval. After a brief wait, an approval will be returned authorizing or declining the credit card charges. There may also be a promotional message from the credit card company included as part of the credit card authorization information. Read this message if doing so is the policy at your property.

When the credit card interface has the Enable Resend check box selected in its configuration (see Understanding the General Tabbed Area for details), if a credit card payment fails to post to OPERA because of a disruptive event, such as a session disconnect or error before the posting, and the settlement was sent to the interface, then OPERA will check on the posting when the reservation is accessed again. When the reservation is accessed, OPERA searches for any payments that were sent to the interface, but not posted to OPERA. These postings will then be resent to OPERA from the interface.

A Reservation Posting is checked if it is pending or not from the following different points in OPERA:

- Accessing the Billing Screen (CHKOUT02) from the Reservation.

- Making a payment on the Payment (PAYMENT) form.

- Checking out the reservation from the Scheduled Check Out (INHSESRC) screen.

- Closing a folio for a guest that has an Open Folio from the Billing (CHKOUT02) screen.

- Prior to changing the status of a reservation to Checked Out from the Billing (CHKOUT02) screen.

Approval Code. Displays the approval code obtained from the guest's credit card company. "Not Approved" or another message appears here if the authorization is declined.

The amount, credit card number, and type are then displayed for verification.

Promotional Texts. Any promotion text from the credit card company is displayed.

Select the OK button to close the screen.
Dynamic Currency Conversion

If the Dynamic Currency Conversion add-on license (OPP_DCC) is active at your property, you may be prompted to indicate whether the guest wants to use DCC for settlement if the guest's credit card is based on a currency other than your hotel's local currency.  See Dynamic Currency Conversion for details. When MICROS Payment Gateway (MPG) is the active credit card interface, the application settings CASHIERING > PRINT AUTHORIZATION RECEIPT and CASHIERING > PRINT DCC RECEIPT will be available. When either of these are set to Y, the setting can be set to DO NOT PRINT, ASK TO PRINT, or ALWAYS PRINT.
Credit Card Rebate

Note: Credit card rebates apply only to credit cards defined as EFT — that is, credit card payment methods having a transaction code that has the EFT option selected (Configuration > Cashiering > Codes > Transaction Codes).

When a credit card payment method is selected, and a  negative payment, or rebate, is applied to a guest's bill, OPERA performs a separate verification to reduce the likelihood of fraudulent credit card activity. (This feature is available when the CASHIERING > CREDIT CARD REBATE VALIDATION application parameter is set to Y.)

When you attempt to post a rebate payment using a credit card Payment Code, OPERA first checks to ensure that the credit card has been used for previous postings on the guest's bill, and if so, that the net sum of the previous debit and credit postings is greater than or equal to the amount of the rebate.

If the credit card has no prior debit postings, or if the net sum of previous debit/credit postings is less than the rebate amount, the message, "Credit card has insufficient debit activity for this rebate. Do you wish to override?" appears.

As with all OPERA features, your user permissions (Cashiering > CC Rebate Override) determine whether you can override this restriction and continue posting the rebate.

Select Yes to continue posting the rebate. A Reference field appears in which you must enter supplemental information (such as a reason) before you can post the rebate. The text you enter must be at least 6 characters in length. This information will appear in the Reference field on the Billing screen. Select No to return to the Payment screen.

Show Me

 Payment Type Icons

 Calculate Change Due

 Email Folio During Settlement Payment

See Also

Settlement
Check Out
Check In
Check Out - Direct Billing
Direct Billing
Credit Card Approvals
Deposits
