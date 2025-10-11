# NO SHOW AND CANCELLATION POSTINGS Application Setting

**Topic**: No Show
**Category**: Application Settings
**Source**: No Show\Application Settings\NO SHOW AND CANCELLATION POSTINGS Application Setting.md
**Generated**: 2025-10-09T10:55:22.497Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: No Show

---

## Documentation Content

# NO SHOW AND CANCELLATION POSTINGS Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/noshow_and_cancellation_postings_param.htm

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
NO SHOW AND CANCELLATION POSTINGS Application Setting

Group.  CASHIERING

Type. Function

Application. PMS

Description.  The ability to post to no show and canceled reservations.

Internal Name. NOSHOW_AND_CANCELLATION_POSTINGS

Property Determination. The No Show Posting functionality enables a property to post revenue against a no show reservation in order to realize the revenue and get the deposit off of the deposit ledger, but still show the reservation status as a No Show for statistical purposes. When this function is active and the Billing screen is accessed for a canceled or no show reservation that has a deposit, a prompt asks the users if they would like to post the deposit amount to the folio. This prompt will however not appear if the deposit has been automatically posted to the folio by the end-of-day routine.

Activation / Inactivation Rules. 

This function cannot be deactivated if there are any reservations with pre-stay charges on the guest folio (not the deposit posting). OPERA will prompt that there are existing reservations with a Canceled status and have pre-stay charges.

When this function is off, if a reservation with a pre-stay charge is being canceled, OPERA will prompt that the reservation has a pre-stay charge and it cannot be canceled.

Available Values.

Y- Yes

N- No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Cashiering > Billing

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
