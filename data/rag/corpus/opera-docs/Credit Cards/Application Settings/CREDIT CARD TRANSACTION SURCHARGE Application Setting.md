# CREDIT CARD TRANSACTION SURCHARGE Application Setting

**Topic**: Credit Cards
**Category**: Application Settings
**Source**: Credit Cards\Application Settings\CREDIT CARD TRANSACTION SURCHARGE Application Setting.md
**Generated**: 2025-10-09T10:55:17.384Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Credit Cards

---

## Documentation Content

# CREDIT CARD TRANSACTION SURCHARGE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/cc_surcharge_param.htm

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
CREDIT CARD TRANSACTION SURCHARGE Application Setting

Group.  CASHIERING

Type.  Parameter

Application.

PMS

ORS (property)

OVOS

Description. Ability to post a Credit Card Surcharge. The Application Parameter Setting DEFAULT CC SURCHARGE TRN CODE has to be configured as well.

Internal Name. CC_SURCHARGE

Property Determination. When set to Y, a credit card surcharge percentage and threshold level can be configured for credit card payment types. These fields will be available on the Setup>Configuration>Cashiering>Payment Types screen. When posting a payment, the credit card surcharge percentage will display on the Payment, Post It, and Deposit screens provided the Amount Due is equal to or greater than the threshold amount.

In ORS/OCIS, this feature is only available for deposits.

Activation / Inactivation Rules. 

<none>

Available Values.

Y-Yes

N-No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

DEFAULT CC SURCHARGE TRN CODE

When Credit Card Transaction Surcharge is set to Y, users will not be allowed to change the Advanced Deposit Handling setting to anything other than a 0, 1 or 2.

Affected Areas

Menus / Screens / Fields.

Setup>Configuration>Cashiering>Payment Types

Cashiering>Billing>Search>Select>Payment

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

There are no changes made to accommodate any specific country requirements, the local/regional office must evaluate the legal and any other functional requirements based on the country where customer wants to activate this parameter.
