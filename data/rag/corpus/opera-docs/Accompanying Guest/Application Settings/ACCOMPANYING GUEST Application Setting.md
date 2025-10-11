# ACCOMPANYING GUEST Application Setting

**Topic**: Accompanying Guest
**Category**: Application Settings
**Source**: Accompanying Guest\Application Settings\ACCOMPANYING GUEST Application Setting.md
**Generated**: 2025-10-09T10:55:13.311Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Accompanying Guest

---

## Documentation Content

# ACCOMPANYING GUEST Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/accompanying_guest_param.htm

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
ACCOMPANYING GUEST Application Setting

Group.  Reservations

Type.  Function

Application.  PMS

                     ORS(Global)

Description.  Activate Accompanying Guest Functionality.

Internal Name. ACCOMPANYING_GUEST

Property Determination. For those times when you have more than one guest in the room, but you don't want to bother with setting up a share as they don't need separate accounts, do you want the ability to just attach the additional guests' names to the account for lookup purposes only (so they can be found for phone calls, etc)? An accompanying guest is often used to add a guest to a reservation without opening a folio or allowing separate billing for the guest. This function is sometimes used instead of the Share function if very simple shares are needed.

Activation / Inactivation Rules. 

If inactivated and Accompanying Guests exist, a warning message will be displayed.

Available Values.

Y (Yes)

N (No)

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Reservations>Options>Accompanying

Ctrl+F7

Kiosk

Reports & Report Forms.

Res1.fmx Filter on res_detail

INH1.fmx Filter on gibyroom and arrchkinbyroom

GRP3.fmx Filter on gibygroup

GRP1.fmx Filter on grprmlist

PRF4.fmx Filter on sp_forecast

INH9.fmx- Filter on giratevariance

Permissions.

ACCOMPANY GUEST

Other Areas.

<none>
