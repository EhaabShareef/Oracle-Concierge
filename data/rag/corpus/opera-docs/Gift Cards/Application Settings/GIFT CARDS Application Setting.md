# GIFT CARDS Application Setting

**Topic**: Gift Cards
**Category**: Application Settings
**Source**: Gift Cards\Application Settings\GIFT CARDS Application Setting.md
**Generated**: 2025-10-09T10:55:20.035Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Gift Cards

---

## Documentation Content

# GIFT CARDS Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/gift_cards_param.htm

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
GIFT CARDS Application Setting

Group.  IFC

Type.  Parameter

Application.  PMS

Description.  Activate Gift Cards Functionality.

Internal Name. GIFT_CARDS

Property Determination. An additional IFC Credit Card Type, SV (which stands for “stored value”), has been added to handle an increasingly popular variation on the credit card payment option — gift cards. If a payment method has IFC CC Type of SV assigned, authorization procedures are typically different from the standard credit card.

Note: This setting activates the SV Payment Type only which allows payment with a gift card.  If full stored value functionality is needed (activate, issue, reload) a setting in the Interface Configuration is available.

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

Configuration>Setup>Property Interfaces>Credit Card Interface>Functionality Setup

Configuration>Cashiering>Payment Types

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

When the SV card type is selected for a payment type, a check for an existing bin range is performed. If the bin range does exist, a validation as per the bin range will be completed. But if the bin range does not exist, then the ranges will not be checked.

 

But if a validation rule has been configured for the SV payment type, then the gift card will be validated as per that configured rule.
