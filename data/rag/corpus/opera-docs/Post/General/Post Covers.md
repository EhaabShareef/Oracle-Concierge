# Post Covers

**Topic**: Post
**Category**: General
**Source**: Post\General\Post Covers.md
**Generated**: 2025-10-09T10:55:24.033Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Post

---

## Documentation Content

# Post Covers

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/post_covers.htm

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
Post Covers

The Post Covers screen (Cashiering > Cashier Functions > Post Covers) is used to view and report on transaction codes configured for Post Covers. From this screen you may manually adjust the number of covers associated with the selected transaction code. In the Covers Today column, a user can enter the number of covers to be posted to the selected transaction code.

This feature is available when the CASHIERING > MANUAL POST COVERS application parameter is set to Y.

Note: Only transaction codes configured for Post Covers will display in the results grid. See Transaction Codes for more information.
Search Results Grid

Trn. Code. Displays all transaction codes marked as “Post Cover.” For information on how to configure a transaction code as Post Covers see Transaction Code Setup.

Revenue Today. Daily revenue, as posted in the system. Daily revenue total is excluding any taxes in the case of inclusive taxes (i.e., the net amount).

Example

User is posting $90.00 on transaction code 3000 which is configured with a generate of 10%

Net amount is 81.82

Tax amount is 8.18

Post Covers screen shows 81.82. Billing screen would show 90.00, financial reports would show either gross or net amount depending on the selection.

Covers Today. You can manually enter covers in this column. This adjustment figure represents any additional covers for today. The Covers MTD and Covers YTD will adjust accordingly.

Covers Journal. Displays the calculated total of the covers for the transaction code. Typically these covers will be posted by a POS interface. However, there is a way of manually posting covers. Go to PMS > Cashiering > Billing and select an in-house reservation.  Post a transaction against one of the transaction codes marked as Post Covers. After you have posted the transaction, double-click on that transaction or use the Edit button. On the Edit Transaction Details screen there is a Covers field where you can enter the number of covers. When you return to the Post Covers screen you can see the covers in the Covers Journal column. On the Edit Transaction Details screen you can add covers to any transaction code regardless of whether the Post Covers flag is configured for the transaction code. However, on the Post Covers screen you will only see those transaction codes that are flagged as Post Covers. This is considered to be the intended functionality.

Covers MTD. Displays the total number of covers for the Month-to-Date.

Covers YTD. Displays the total number of covers for the Year-to-Date.

Note: A COVERS column is included in the following views: EXP_TRANSACTIONS_DAY, BOF_FTREVENUE_RECORDS, and BOF_REVENUE_RECORDS. (These views are used by exports such as TRXCODEEXP export and back office exports available when the OPP_BO license code is active). The COVERS column shows the total of the manually posted covers for each transaction code (as shown in Covers Today) that is configured for Post Covers, plus the covers from FINANCIAL_TRANSACTIONS (as shown in Covers Journal).
Buttons

Print. Select to print the displayed results grid. When selected, a new report will open for the last executed search criteria on the form (e.g., Date, Trn. Code and Property). This report can only be accessed by selecting the Print or Preview button and will not be available from Miscellaneous > Reports.

See Also

Transaction Codes
