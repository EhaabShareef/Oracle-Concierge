# AR Credit Limit (ar balance with ARA1.FMX)

**Topic**: Accounts Receivable
**Category**: General
**Source**: Accounts Receivable\General\AR Credit Limit (ar_balance with ARA1.FMX).md
**Generated**: 2025-10-09T10:55:13.515Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Accounts Receivable

---

## Documentation Content

# AR Credit Limit (ar_balance with ARA1.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/ar_balance_help.htm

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
AR Credit Limit (ar_balance with ARA1.FMX)

Note: This report is only available when the CASHIERING > ACCOUNTS RECEIVABLES application function is set to Y.

The AR Credit Limit Report displays a summarized alphabetic listing of all accounts with their balances for the current Business Date. Based on the selection criteria on the attached form, the report can filter out Accounts that have a Zero balance and also only display those accounts that have exceeded their configured Credit Limit. The Credit Limit is pulled from the Credit Limit field on the Account Setup form.
Selection Criteria

Sort Order. Account Name, Account Number, Balance Ascending, Balance Descending.

Exclude Zero Balance Accounts. If checked, the output will not display any AR accounts whose balance is zero.

Exceeded Credit Limit Only. If selected, the output will only display those AR accounts that have exceeded the configured credit limit amount. You configure this credit limit amount for each AR account in Account Setup.
Report Output

Account No. Number assigned to the AR Account.

Account Name. Name attached to the AR Account.

City. City attached to the AR Account.

AR Balance. Total AR Balance for the AR Account.

Credit Limit/LOC. Credit Limit assigned to the AR Account. The credit limit that is displayed in this column is retrieved based on the following steps:

1. Is a Credit Limit attached to the particular AR Account? If Yes, then populate the amount. But if not, then;

2. Is a Credit Limit attached to the AR Account Type assigned to the AR Account? If Yes, then populate the amount. But if not then;

3. Is a Credit Limit defined for the AR>Global Credit Limit application setting? If Yes, then populate this amount. But if not then;

4. The Credit Limit amount will remain blank.

Over. Total amount the AR Account is over their set credit limit.

Total AR Balances. Total amount of AR Balances that is calculated by adding all of the AR Balance figures on the report.

Total AR Overages. Total amount of AR Overages that is calculated by adding all of the AR Over figures on the report.
