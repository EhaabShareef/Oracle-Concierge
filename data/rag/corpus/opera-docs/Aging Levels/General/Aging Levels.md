# Aging Levels

**Topic**: Aging Levels
**Category**: General
**Source**: Aging Levels\General\Aging Levels.md
**Generated**: 2025-10-09T10:55:13.978Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Aging Levels

---

## Documentation Content

# Aging Levels

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/ar_aging.htm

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
Aging Levels

Aging levels are categories that can be used to provide a breakdown of account balances (debits and credits) based on the amount of time they have been "on the books." Up to 6 levels can be established. For example, you might have aging levels for balances up to 30 days old, for balances 31 to 60 days old, for balances 61 to 90 days old, for balances 91 to 120 days old, for balances 121 to 180 days old, and for balances 181 days old and older. (Aging levels are set up in System Configuration > AR > Aging Levels.)

Note: The aging "clock" is determined by the AR > Date for Aging application setting. Choices include the date the invoice is transferred to AR from Front Office (ART); the date the invoice is closed (INC); the guest check out date (COD); or the date when the interim bill is generated on a reservation and settled to an AR account (ING). (See Date for Aging application setting for details.)

The AR Account screen provides a summary of the aging level information for the account. For each aging level, the screen shows the net total of debits minus credits.

The total outstanding balance for the account is shown below the grid on the AR Account screen.

More detail is provided when you select the Aging option from the Options menus available from either the AR Account Search screen or the AR Account screen. (The AR Account Posting Options menu is accessible from the AR Account screen; the Account Maintenance Options menu is accessible from the AR Account Search screen.)

The Aging Info screen shows the following information:

Levels. The aging levels set up for this property. (Aging levels are set up in System Configuration > AR > Aging Levels.)

Open Debits. The total debits for each aging level.

Credits. The total credits for each aging level.

Note: The Aging Info screen displays only unapplied credits, i.e., payments that have not been applied to any invoices.

Total. The grand total debits and credits for the account.
Aging Level Reports

Account aging information is also available from the following AR reports (Miscellaneous > Reports).

Aging Summary for All Types (ARALLAGETYPE). Aging level data for individual AR accounts by account type.
Aging Summary of All Accounts (ARAGINGSUM). Aging level data for individual AR accounts.
Aging by Type Only (ARAGETYPE). Aging level data for individual AR accounts in a selected account type.
Aging Summary by Types (ARAGING). Aging level data aggregated by AR account type.

See Also

Aging Levels Setup
AR Options Menu
Close Invoice
Reports Setup
AR Options
