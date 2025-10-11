# CREDIT CARD REBATE VALIDATION Application Setting

**Topic**: Credit Cards
**Category**: Application Settings
**Source**: Credit Cards\Application Settings\CREDIT CARD REBATE VALIDATION Application Setting.md
**Generated**: 2025-10-09T10:55:17.382Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Credit Cards

---

## Documentation Content

# CREDIT CARD REBATE VALIDATION Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/credit_card_rebate_validation_param.htm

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
CREDIT CARD REBATE VALIDATION Application Setting

Group.  CASHIERING

Type.  Parameter

Application.  PMS

Description.  Allow a rebate by Credit Card Number. In addition, OPERA will perform a verification of the credit card and will verify that it matches the previously charged credit card.

Internal Name. CREDIT_CARD_REBATE_VALIDATION

Property Determination. When a credit card payment method is selected, and a negative payment, or rebate, is applied to a guest's bill, OPERA performs a separate verification to reduce the likelihood of fraudulent credit card activity.

When you attempt to post a rebate payment using a credit card Payment Code, OPERA first checks to ensure that the credit card number has been used for previous postings on any guest's bill, and if so, that the net sum of the previous debit and credit postings is greater than or equal to the amount of the rebate.

Activation / Inactivation Rules. 

<none>

Available Values.

Y- Yes

N- No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Cashiering>Payment

Cashiering>Check Out>Quick Check Out

Reports & Report Forms.

Credit Card Rebate

Permissions.

CC REBATE OVERRIDE

Other Areas.

When this application parameter is set to Y, the Reference field is mandatory for negative amount with Credit Card payment methods in Cashiering>Billing>Settlement/Payment/Check Out buttons>Payment Screen and AR>Account Maintenance>AR Account Select>Payment button>Payment Screen.
