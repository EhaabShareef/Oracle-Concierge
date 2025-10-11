# WELCOME OFFER PAYMENT METHOD Application Setting

**Topic**: Offer Payment
**Category**: Application Settings
**Source**: Offer Payment\Application Settings\WELCOME OFFER PAYMENT METHOD Application Setting.md
**Generated**: 2025-10-09T10:55:22.673Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Offer Payment

---

## Documentation Content

# WELCOME OFFER PAYMENT METHOD Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/welcome_offer_payment_method_param.htm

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
WELCOME OFFER PAYMENT METHOD Application Setting

Group. FRONT DESK

Type. Setting

Application.

PMS

Description. Defines the Method of Payment available on the Post It screen and must be used to settle the Post It transaction selected during Welcome Offer Alert process so that it is posted to the PM room specified in the WELCOME OFFER PSEUDO ROOM setting.

Internal Name. WELCOME_OFFER_PAYMENT_METHOD

Property Determination. This is available when the FRONT DESK > WELCOME OFFER ALERT application parameter is active.

Activation / Inactivation Rules. 

This is a mandatory application setting. After it has been set, the value can be changed but not deleted from the setting. When changing from one payment method to another, the previous payment method becomes available for billing settlement along with regular payment methods.

Available Values.

The values displayed are only those payment methods that are associated with Transaction Codes configured as ‘Others’, but excludes payment methods whose 'Others' type transaction codes are set up in any other application settings. The Transaction Code used for this method of payment must be:

Set up with the Display Code value, which becomes the label for the method of payment button on the Post It screen.
Not selected in any other application settings.

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

FRONT DESK > WELCOME OFFER OPTIONS

FRONT DESK > WELCOME OFFER ALERT

FRONT DESK > WELCOME OFFER PSEUDO ROOM

Affected Areas

Menus / Screens / Fields.

Configuration > Reservations > Codes > Alert Definitions > Welcome Offer.

Front Desk > Arrivals.

Configuration > Cashiering > Codes > Articles.

Cashiering > Post It.

System Configuration > Cashiering > Codes > Articles.

Setup > Configuration> Reservations > Item Inventory Setup.

Setup > Configuration> Cashiering> Codes > Transaction Codes.

Setup Configuration > Cashiering > Payment Types.

Reports & Report Forms.

cf_articles

finjrnl_articles

alerts

trans_revenues

Permissions.

WELCOME OFFER ALERT CONFIGURATION

POST IT

ALERT DEFINITION

TRANSACTION ARTICLES

Notes.

<none>
