# Revenue Pool Accounts Settlement

**Topic**: Revenue
**Category**: General
**Source**: Revenue\General\Revenue Pool Accounts Settlement.md
**Generated**: 2025-10-09T10:55:26.307Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Revenue

---

## Documentation Content

# Revenue Pool Accounts Settlement

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/strata_style_management_understanding_the_trust_account_settlement_screen.htm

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
Revenue Pool Accounts Settlement

Transactions can be settled during an open period only. When the Ownership > Revenue Pooling application function is set to Y, the Revenue Pool Account Settlement screen allows you to review all of the transactions in the revenue pool account for the period, by unit element, before finalizing the settlement. From the Account Settlement screen, you can review the header information, search for specific transactions, and review the specific details of transactions. To access this screen, select the Settle button from the (Revenue Pool) Account Maintenance screen.  

If any revenue has not been posted, OPERA prompts you to verify that you want to continue. If the Hold AR parameter is turned on, OPERA prompts you that transactions on hold will be transferred to the next period.

The Revenue Pool Account Settlement screen appears, displaying all transactions for a specific unit element. Each unit element is identified in the Element Code field.

Review the transactions for each unit element to verify they are accurate, and then select the Next> button to review the next unit element, or the <Back button to return to a previous element. When you have reviewed all transactions for all unit elements, the Revenue Pool Account Settlement Summary screen appears, allowing you to finalize the settlement.
Header Area

The Header area displays basic information about the revenue pool account, including account name and balance, and the following information:

Begin Date. The beginning date of the account period.

End Date. The end date of the account period.

Element Code. The element code.

Trn. Code. The transaction code.

Amount. The total amount of the transaction code for the period.
Results Grid

The results grid displays the following information:

Unit. The unit number.

Contract No. The contract number.

Points. The number of points.

Days. The number of days.

% Share. A combination of the points and the multiplier.

Amount. The amount of the transaction.

Name. The owner's name.

Account No. The account number.

Owner %. The percentage to the owner.

Owner Amount. The amount due to the owner.

Note: When the General > Component Rooms application function to Y, and a revenue pool is being settled, in case there are Owner contracts for Component room that participate in revenue pool, only the physical rooms that make the component room are eligible for the revenue/expenses distribution. The component rooms will never be considered for revenue/expenses distribution in revenue pool.

For Example:

Physical Room = 101 and 102
Component Room made up of 101 and 102 = 101102

1. IF Room  101 is occupied by an owner/auth user, neither 101 nor 101102 will be eligible for pooled revenue/expenses
2. IF Room 102 is occupied by an owner/auth user, neither 102 nor 101102 will be eligible for pooled revenue/expenses
3. IF 101 & 102 are occupied by owners/auth users, neither 101 nor 102 nor 101102will be eligible for pooled revenue/expenses.
4. IF neither 101,102 nor 101102 are occupied by an owner/authorized user i.e. VACANT or  occupied by any possible combination of rental occupancy, still only the Room 101 and 102 only will be considered for revenue / expenses distribution in revenue pool.

See Also

Finalizing the Revenue Pool Account Settlement Process
About Revenue Pools
Revenue Pool Accounts
Account Maintenance for Revenue Pools
Posting New Transactions
Editing Transactions
Revenue Pool Account Statements
Revenue Pooling
