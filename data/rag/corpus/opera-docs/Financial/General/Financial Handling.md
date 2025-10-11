# Financial Handling

**Topic**: Financial
**Category**: General
**Source**: Financial\General\Financial Handling.md
**Generated**: 2025-10-09T10:55:19.441Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Financial

---

## Documentation Content

# Financial Handling

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/financial_handling.htm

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
Financial Handling

This topic describes how OPERA handles certain financial transactions on the trial balance. The following transactions are examined:

Currency Exchange
Check Exchange
Transfer to AR
Deposit Payment
Deposit Transfer Upon Check-in
AR Invoice Payment
AR InvoiceCurrency Exchange

OPERA tracks currency exchange using a single transaction code which is set by the Cashiering Application Parameter CURRENCY_EXG_PAIDOUT.

All transactions on the trial balance are reported in the local currency of the hotel.

The following example shows the trial balance for an exchange of Australian $100 to local US $50.51.

Trn. Code

Description

Net Amount

Deposit Ledger

Guest Ledger

Balance For

04-JUL-02

196.00

0.00

0.00

 

 

 

0.00

0.00

196.00

196.00

 

 

 

Debit

Credit

Debit

Credit

8503

Currency Ex.

 

 

 

50.51

 

3000

Cash

0.00

 

 

 

50.51

Total

 

0.00

0.00

0.00

50.51

50.51

 

 

 

0.00

0.00

246.51

246.51

 

 

196.00

0.00

0.00

A debit (paid out) is posted to 8503 - Currency Exchange, and a credit is posted to 9000 Cash for the local equivalent value of the Australian dollars received. The net result in the Guest Ledger is zero, with the balance of the Guest Ledger unaffected by this transaction. Local currency is paid out to the guest and foreign currency is received in. There is no change to the ledger balance.
Check Exchange

Check exchange tracking uses the same principal as currency exchange. A single transaction code is set by Cashiering Application Parameter CHECK_EXG_PAIDOUT. The Cashiering Application Parameter CHECK_TRXCODE identifies the check payment method against which the credit will be posted.

Trn. Code

Description

Net Amount

Deposit Ledger

Guest Ledger

Balance For

06-JUL- 02

1,196.00

0.00

0.00

 

 

 

0.00

0.00

246.51

246.51

 

 

 

Debit

Credit

Debit

Credit

8504

Check Ex.

 

 

 

200.00

 

9010

Check

0.00

 

 

 

200.00

Total

 

0.00

0.00

0.00

200.00

200.00

 

 

 

0.00

0.00

446.51

446.51

 

 

1,196.00

0.00

0.00

A debit (paid out) is posted to 8504 - Check Exchange, and a credit is posted to 9010 Check.
Transfer to AR

AR Ledger payment (sometimes called direct bill payment) is used to transfer a Guest Ledger invoice amount to the property's AR Ledger. The AR Ledger is used for companies, agents, or individuals who request charge back to a credit account they have established with the property for payment at a later date. Invoices transferred (at check out time) to the AR Ledger then age until payment is received and applied against the invoice within AR.

The AR Ledger payment method is controlled by the Cashiering Application Parameter AR_SETTLE_CODE.

Trn. Code

Description

Net Amount

Deposit Ledger

Guest Ledger

Pkg Ledger

AR Ledger

Balance For

03-JUL- 02

0.00

0.00

0.00

0.00

0.00

 

 

 

0.00

0.00

0.00

0.00

0.00

0.00

0.00

0.00

 

 

 

Debit

Credit

Debit

Credit

Debit

Credit

Debit

Credit

1000

Accommodation

90.91

 

 

100.00

 

 

 

 

 

2101

Food

47.62

 

 

60.00

 

 

 

 

 

2102

Beverage

19.09

 

 

20.00

 

 

 

 

 

2600

Minibar

23.81

 

 

25.00

 

 

 

 

 

3100

Local Call

1.00

 

 

1.00

 

 

 

 

 

8100

Federal Tax

10.00

 

 

 

 

 

 

 

 

8150

State Tax

2.72

 

 

 

 

 

 

 

 

9003

Direct Bill

0.00

 

 

 

196.00

 

 

196.00

 

Total

 

196.00

0.00

0.00

196.00

196.00

0.00

0.00

196.00

0.00

 

 

 

0.00

0.00

196.00

196.00

0.00

0.00

196.00

0.00

 

 

196.00

0.00

0.00

0.00

196.00

In this example, 9003 - Direct Bill is used to pay invoices of $100 and $96.

Direct bill payment is recorded as a credit to the Guest Ledger and reduces the General Ledger balance by the amount paid. A corresponding debit is posted to the AR Ledger, increasing the balance of the AR Ledger by an equal amount.
Deposit Payment

Deposit payments are used to post deposits received from reserved guests who are due to arrive on a future date. The payment method used to receive the deposit amount is posted directly to the Deposit Ledger.

Trn. Code

Description

Net Amount

Deposit Ledger

Guest Ledger

Balance For

07-JUL- 02

1,196.00

0.00

0.00

 

 

 

0.00

0.00

446.51

446.51

 

 

 

Debit

Credit

Debit

Credit

9000

Cash

0.00

 

300.00

 

 

Total

 

0.00

0.00

300.00

0.00

0.00

 

 

 

0.00

300.00

446.51

446.51

 

 

1,196.00

-300.00

0.00

The Deposit Ledger credit balance is increased by the amount of the deposit payment.

Note: The balance of the Deposit Ledger is regarded as a liability by the property on the profit and loss statement.
Deposit Transfer Upon Check In

When a reserved guest who has made a deposit payment checks in, the credit balance reported on the Deposit Ledger is transferred to the Guest Ledger. OPERA uses an internal transaction code controlled by the Cashiering Application Parameter DEPOSIT_LED_TRX_CODE for this purpose.

Trn. Code

Description

Net Amount

Deposit Ledger

Guest Ledger

Balance For

08- JUL-02

1,196.00

-300.00

0.00

 

 

 

0.00

300.00

446.51

446.51

 

 

 

Debit

Credit

Debit

Credit

1000

Accommodation

300.00

 

 

300.00

 

8100

Federal Tax

21.00

 

 

21.00

 

8150

State Tax

9.00

 

 

9.00

 

9890

T/F Deposit

0.00

300.00

 

 

300.00

Total

 

330.00

300.00

00.00

330.00

300.00

 

 

 

300.00

300.00

776.51

746.51

 

 

1,526.00

0.00

30.00

For each reservation checked in, a debit posting is made to the Deposit Ledger for the deposit amount that was paid toward the reservation (in this example, $300). This action reduces the credit balance of the Deposit Ledger by an equal amount. A corresponding credit using the same transaction code is posted to the Guest Ledger, thereby reducing the debit balance of the Guest Ledger by the same amount.

In the example, the Guest Ledger also contains the $300 room and tax charges posted during Night Audit, resulting in a closing balance of $30 on the Guest Ledger (10% goods and services tax).
AR Invoice Payment

The following trial balance shows the payment of $1,000 on an open balance invoice in AR.

Trn. Code

Description

Net Amount

Deposit Ledger

Guest Ledger

Pkg Ledger

AR Ledger

Balance For

09-JUL- 02

1,526.00

0.00

30.00

0.00

1,196.00

 

 

 

300.00

300.00

776.51

746.51

0.00

0.00

1,196.00

0.00

 

 

 

Debit

Credit

Debit

Credit

Debit

Credit

Debit

Credit

9000

Cash

0.00

 

 

 

30.00

 

 

 

1,000.00

Total

 

0.00

0.00

0.00

0.00

30.00

0.00

0.00

0.00

1,000.00

 

 

 

300.00

300.00

776.51

776.51

0.00

0.00

1,196.00

1,000.00

 

 

1,526.00

0.00

0.00

0.00

196.00

Payment of an AR invoice is reported directly in the AR Ledger as a credit against the payment method used. The opening balance of the AR Ledger is reduced by the payment amount posted.
AR Invoice

Posting charges directly to an AR results in the balance of the AR Ledger increasing accordingly.

Trn. Code

Description

Net Amount

AR Ledger

Balance For

14-JUL-02

0.00

0.00

 

 

 

0.00

0.00

 

 

 

Debit

Credit

1000

Accommodation

 

100.00

 

 

Food

 

20.00

 

 

Currency Exch

 

 

 

 

Cash

 

 

 

 

Direct Bill

 

 

 

 

Check

 

 

 

Total

 

420.00

120.00

00.00

 

 

 

120.00

00.00

 

 

420.00

120.00

Revenue is reported directly in the AR Ledger and the closing balance increases by the amount of the invoice.

See Also

Cross Property Postings
