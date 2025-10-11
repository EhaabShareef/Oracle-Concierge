# CC PRE CHECK IN AUTHORIZATION Application Setting

**Topic**: Cc Pre
**Category**: Application Settings
**Source**: Cc Pre\Application Settings\CC PRE CHECK IN AUTHORIZATION Application Setting.md
**Generated**: 2025-10-09T10:55:15.937Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Cc Pre

---

## Documentation Content

# CC PRE CHECK IN AUTHORIZATION Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/cc_pre_check_in_authorization_param.htm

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
CC PRE CHECK IN AUTHORIZATION Application Setting

Group.  RESERVATIONS

Type.  Parameter

Application.

PMS

Description. Ability to pre-authorize credit cards on reservations prior to check in.

Internal Name. CC_PRE_CHECK_IN_AUTHORIZATION

Property Determination. Activation of this parameter allows a property to obtain credit card authorizations for guests arriving on the current business date, without checking in the guest at that time. This will accommodate the scenarios where the guest is ready to check in, presents the card to be swiped, but the room is not ready yet. This would allow the credit card to be swiped so that when the room is ready, the room keys could be delivered to the guest, instead of the guest having to return to the reception area.

If a due in reservation already has sufficient authorization, user will not be prompted with a question "Do you wish to authorize the credit cards for this pre-check in reservation". However if any changes occur to the reservation that necessitate additional authorization, then the prompt will appear.

Irrespective of whether the guest is arriving on the current business date or in the future, credit card authorizations prior to check in are recorded with a transaction type of PRE CHECKIN.

Note: The Credit Cards reservation option will be grayed out for reservations that are not checked in if this parameter is set to N.

Activation / Inactivation Rules. 

This application parameter cannot be set to N if the IFC>Mobile Audio Key application parameter is set to Y.

Available Values.

Y-Yes

N-No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Front Desk>Arrivals>Edit>when selecting Save or OK, the user will be asked if they would like to Authorize the Credit Card if a credit card payment method exists on the reservation.

Reservations>New Reservation>Options

Reservations>Update Reservations>Options

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
