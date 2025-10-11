# AUTO CHECKIN SHARE WITH RESERVATION Application Setting

**Topic**: Auto
**Category**: Application Settings
**Source**: Auto\Application Settings\AUTO CHECKIN SHARE WITH RESERVATION Application Setting.md
**Generated**: 2025-10-09T10:55:14.554Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Auto

---

## Documentation Content

# AUTO CHECKIN SHARE WITH RESERVATION Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/auto_checkin_share_with_reservation_param.htm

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
AUTO CHECKIN SHARE WITH RESERVATION Application Setting

Group.  RESERVATIONS

Type.  Parameters

Application.  PMS

Description. When a sharing reservation is checked in, automatically check in any other sharers whose arrival date is today's date.  If you add a sharer after any of the guests who are sharing the room have already checked in and the arrival date of the new sharer is today’s date, the added sharer is automatically checked in without prompts.

Internal Name. AUTO_CHECKIN_SHARE_WITH_RESERVATION

Property Determination. With automatic check-in of sharing reservations, check-in validations will take place in the background. If any of the validations fail, the automatic check-in will be halted, the appropriate prompts will appear, and the check-in must be handled manually.

Activation / Inactivation Rules. 

<none>

Available Values.

Y (Yes)
N (No)

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Reservations>Options>Shares

Front Desk>Arrivals>Check In

Any screen where check in can be done (i.e. Quick Keys)

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

The Check In Process is affected by Pop Up Blocker configuration, Print Registration Card and Check In Successful messages for example.

The Check In Process is affected by Reservation Alerts defined at check in. These Check In Alerts will continue to display even when this parameter is active.

If the Extension function is active, extensions will be prompted for the first share checked in, all additional shares automatically checked in will assume a blank extension number. Users can edit the additional share reservations and assign extensions if required.

If the Virtual Numbers add-on license code is active and configured as Guest Based, the Virtual Number screen will be displayed for each share reservation being checked in. If the Virtual Number configuration is room based, the Virtual Number screen will display for the first share reservation being checked in only when this parameter is Y.

If the Chip and Pin function is active, the Payment Method screen will display for those additional shares being automatically checked in with a payment method of CP.
