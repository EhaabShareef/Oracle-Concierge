# ADD AUTH USER ON THE FLY Application Setting

**Topic**: Add
**Category**: Application Settings
**Source**: Add\Application Settings\ADD AUTH USER ON THE FLY Application Setting.md
**Generated**: 2025-10-09T10:55:13.757Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Add

---

## Documentation Content

# ADD AUTH USER ON THE FLY Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/add_auth_user_param.htm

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
ADD AUTH USER ON THE FLY Application Setting

Group.  OWNERSHIP

Type.  Parameter

Application.

OVOS

Description. When creating a rental reservation for an owner room/unit, prompt to add this user to the authorized users list on contract.

Internal Name. ADD_AUTH_USER

Property Determination. When the Ownership > Add Auth User On The Fly application parameter is set to Y, an Authorized user can be added to the contract by simply selecting the Auth. User check box on a reservation for a Rental Unit. This Auth User check box can be screen painted on the Reservation screen. If the Owner Unit is not part of a Rental agreement, then when the unit is attached to a Reservation for a guest that is not an Authorized User, the message "Would you like to add <Last Name>, <First Name> as an Auth. User for the fractional unit <room number>?" is displayed to confirm the guest as an authorized user or not.

Activation / Inactivation Rules. 

Available when the OPV_<version number> Opera Vacation Ownership license is active.

Available Values.

Y-Yes

N-No (default)

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Reservations > New Reservation

Ownership > Dashboard > New Reservation

Ownership > Update Contract

Ownership > Update Contract > Fractional

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
