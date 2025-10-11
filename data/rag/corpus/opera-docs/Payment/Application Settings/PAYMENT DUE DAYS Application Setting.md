# PAYMENT DUE DAYS Application Setting

**Topic**: Payment
**Category**: Application Settings
**Source**: Payment\Application Settings\PAYMENT DUE DAYS Application Setting.md
**Generated**: 2025-10-09T10:55:23.828Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Payment

---

## Documentation Content

# PAYMENT DUE DAYS Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/payment_due_days_param.htm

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
PAYMENT DUE DAYS Application Setting

Group.  CASHIERING

Type.  Parameter

Application.

PMS

Description. Ability to define on the account, the number of days after which the invoice should be paid. If Month End Calc. check box is also selected, the specified number of days will be added to the last day of the month of bill generation date to determine the date after which the invoice should be paid.

Internal Name. PAYMENT_DUE_DAYS

Property Determination. Activation of this parameter gives a property the ability to specify the number, 0-999, of Pay Days for the AR Account of a profile. And when the Month End Calc. check box is selected, then the Payment Due Days value will be taken from the last day of the month for the bill generation date.

Activation / Inactivation Rules. 

<none>

Available Values.

Y-Yes

N-No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Reservations>Profiles>Stats & Info Tab>Information Tab>AR No.

AR>Account Maintenance>Options>Account Setup>Payment Due Days

AR>Account Maintenance>Options>Account Setup>Month End Calc. check box

Configuration>Setup>Screen Design>List of Values Maintenance>LOV Group Maintenance>Pay Days

Configuration>Setup>Screen Design>List of Values Maintenance>LOV Value Maintenance>Pay Days

Reports & Report Forms.

sample_folio

Permissions.

<none>

Notes.

<none>

The following example displays how the functionality for the AR Payment Due Date works when the Month End Cal. check box is selected for the AR Account.
For Example
If a folio is settled to Direct Bill on March 21, 2012 and the Payment Due Days field is set to 45 Days with the Month End Calc. check box selected for the AR Account, the AR Payment Due Date will be displayed as May 15, 2012.
