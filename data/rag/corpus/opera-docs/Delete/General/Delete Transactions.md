# Delete Transactions

**Topic**: Delete
**Category**: General
**Source**: Delete\General\Delete Transactions.md
**Generated**: 2025-10-09T10:55:18.093Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Delete

---

## Documentation Content

# Delete Transactions

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/delete_transactions.htm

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
Delete Transactions

You can delete, or void, a transaction if the posting was made on the current day (that is, if Night Audit has not run since the posting date.), and if the transaction is not a payment posting. Payments and other transactions that have been processed by Night Audit cannot be deleted. Instead, if your user rights allow, you may make an Adjustment. (See Adjustments for details.)

When a transaction is deleted, the posting is removed from the guest's bill and an opposite posting of the original entry is recorded on the Shift Audit for internal communication and tracking. Deleting charges gives you an opportunity to correct a posting and provide the guest with an easily understood folio without messy corrections.

Note: The original posting will always be displayed on internal reports, including the Shift Audit Report.

To delete a transaction, display the In House Guest Search screen (Cashiering > Billing) and select the guest for whom you wish to delete a transaction. The Billing screen appears.

On the Billing screen, select transactions to delete. (See Billing Screen - Selecting Transactions for details.) Right-click on the transaction or transactions you wish to delete and select Delete Transaction from the Quick Menu. A message will notify you if any of the transactions you selected cannot be deleted; otherwise, you are asked to confirm your choice. When you click on Yes, you are prompted to select a reason for the deletion.

Select the Reason code from the LOV.

Select OK to delete the transactions.

See Also

Adjustments
Billing Screen
