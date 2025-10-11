# Credit Card Surcharge on Reservation Deposits

**Topic**: Credit Cards
**Category**: General
**Source**: Credit Cards\General\Credit Card Surcharge on Reservation Deposits.md
**Generated**: 2025-10-09T10:55:17.412Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Credit Cards

---

## Documentation Content

# Credit Card Surcharge on Reservation Deposits

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/credit_card_surcharge_on_deposits.htm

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
Credit Card Surcharge on Reservation Deposits

When the Cashiering>Credit Card Transaction Surcharge application parameter is set to Y, and a surcharge applies to the credit card payment method selected for the deposit payment, the upper grid (Deposit Requested) values will not reflect the surcharge amount. The surcharge will be included in the Deposit Screen lower grid payment Amount.
Transferring the Deposit

Deposits that are paid by a credit card that has a surcharge applied can be transferred to another reservation or reservations.

Select the deposit payment to be transferred in the bottom grid of the Deposit screen and click the Transfer button.
The available list of reservations that the deposit can be transferred to is displayed.
Select the reservation, or reservations, to transfer the deposit to and click the OK button.
The Deposit Amount screen is displayed. The Available Deposit Amount that is displayed excludes any and all of the credit card surcharge amounts that were originally generated when posting the deposit amount. Enter the Amount to transfer, select the correct option, and click the OK button to complete the transfer.

Transfer to a Single Reservation

Transfer to Multiple Reservations

For Example
- A Deposit of 1000.00 is paid using a credit Card that has a 10% surcharge applicable.

- The Deposit Payment is recorded as 1100.00. The 100.00 credit card surcharge has been posted to the Guest Ledger using the transaction code defined by the Cashiering>Default CC Surcharge Trn Code application setting.

- On the Deposit screen in the lower grid, select the deposit payment record and click the Transfer button.

- Select the reservation to transfer the deposit to.

- When the Deposit Amount screen is displayed, the Available Deposit amount is displayed as 1000.00, not including the 100.00 credit card surcharge.

Show Me

 Transfer Deposit with Surcharge Applied

See Also

Reservation Deposits and Cancellations
