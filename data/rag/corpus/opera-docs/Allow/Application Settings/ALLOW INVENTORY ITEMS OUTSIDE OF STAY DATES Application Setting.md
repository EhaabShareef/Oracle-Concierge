# ALLOW INVENTORY ITEMS OUTSIDE OF STAY DATES Application Setting

**Topic**: Allow
**Category**: Application Settings
**Source**: Allow\Application Settings\ALLOW INVENTORY ITEMS OUTSIDE OF STAY DATES Application Setting.md
**Generated**: 2025-10-09T10:55:14.083Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Allow

---

## Documentation Content

# ALLOW INVENTORY ITEMS OUTSIDE OF STAY DATES Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/allow)inv_items_outside_stay_param.htm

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
ALLOW INVENTORY ITEMS OUTSIDE OF STAY DATES Application Setting

Group.  RESERVATIONS

Type.  Parameter

Application.

ORS (Global)

PMS (Property)

S&C

VOS

Description. When activated, Inventory Items can be configured as "Outside of Stay Dates", which will allow the user to attach the item beginning before and/or ending after the stay dates of the Reservation.

Note: When set  to Y, the OXI outbound messages will contain the following elements: "allowOutideStay," "defaultDuration," "promptFixedCharges."

Internal Name. ALLOW_INV_ITMS_OUTSIDE_STAY

Property Determination. Activation of this application parameter enables a property to add Inventory Items to a guest reservation that falls before or after the actual stay dates.

Activation / Inactivation Rules. 

<none>

Available Values.

Y - Yes

N - No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

Available when the Reservations > ITEM INVENTORY application function is set to Y.

Affected Areas

Menus / Screens / Fields.

Setup > System Configuration > Reservations > Item Inventory Setup > New

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

When this application parameter is set to N while a reservation exists at a property that includes an Inventory Item that falls outside the stay dates, a message prompt is displayed to notify the user. The user will be able to cancel the action or continue through with the deactivation.

When this application parameter is set to N, all Inventory Items that have the Allow Outside of Stay Dates check box selected will automatically be updated to have the check box not selected. But if the parameter is later set to Y, then the check box will manually have to be selected for the Inventory Items.
