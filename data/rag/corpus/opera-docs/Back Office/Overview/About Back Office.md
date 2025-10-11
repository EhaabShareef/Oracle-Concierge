# About Back Office

**Topic**: Back Office
**Category**: Overview
**Source**: Back Office\Overview\About Back Office.md
**Generated**: 2025-10-09T10:55:14.790Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Back Office

---

## Documentation Content

# About Back Office

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/about_back_office.htm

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
About Back Office

The OPERA Back Office Export system is designed to meet the needs of hotels and their management companies. The functions of the Accounts Payable, Daily Report, Fixed Assets, Payroll, General Ledger and Financial Statements are provided. All programs integrate directly to the General Ledger System, thus alleviating the necessity of redundant data entry.

The export works as follows:

During installation you assign account numbers from your chart of accounts to every OPERA transaction code.
Within the OPERA system, transaction codes are posted to reservations, folios, groups, companies, travel agents, wholesalers, etc.
During the End of Day Sequence, the system moves transactions into their ledger components, producing daily balanced ledger entries.
With an "OPERA-compatible" Back Office system, the balanced daily journal entries are exported to a network "transfer file." Your Back Office system then imports the transfer file as a journal entry.
Ledger history is stored in the OPERA system. You have the ability to inquire on any ledger account for any past day and display all transactions.
Back Office module features include:

Revenue Transfer - All room, food and beverage, and package component revenues posted during night audit processing is transferred into the back office accounting system and into guest history files.

Market Statistics Transfer - Repeat guest history data is a valuable resource for the sales and marketing department. Data fields such as last date here (from - to), market/group code, postal codes, market IDs, plan codes, room types, special requests, source of business, promotions codes, location codes, VIPs, as well as data in user definable fields provide a wealth of information that helps your marketing department improve guest return rates. This data extraction is also designed for market analysis to see where your business is coming from.

Daily Statistics Transfer - General Ledger and Statistic Ledger analysis information. Transactions are captured for revenues, miscellaneous expenses (which can be processed through Paid-Outs), sub-ledgers’ activity and balances, (Guest, Advance Deposits and Accounts Receivable), payments (cash, credit cards, script, gift certificates, etc.), travel agent commissions activity (commissions payable, commission expense, pre-deducted commissions, checks written).

City Ledger Transfer - A/R invoice charges and payment entries, adjustments and void payments transactions, partial payments transactions, direct bill aging information, and company statements transactions.

Batch Transfer - Available when the Use Batch Transfer Mode? check box in the Back Office Interface Setup screen is set to Y to transfer the information in a batch mode. If you use Batch Transfer Mode, files of the different elements selected for batch transfer are created. With Batch Transfer Mode, you can define the sequence of transfer items. This allows the user to transfer both the city ledger and revenue files at the same time. Two different files are created but only one export occurs.

Miscellaneous Export - Display the General Exports screen where exports can be defined and executed with the OPP_BO Back Office license activated.

Transfer Status - View the transfer status of each transfer type, i.e., the last date a transfer was carried out. The Transfer Status screen displays the date the last export was performed and the file number assigned.
