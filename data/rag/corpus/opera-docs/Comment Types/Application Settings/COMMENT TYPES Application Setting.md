# COMMENT TYPES Application Setting

**Topic**: Comment Types
**Category**: Application Settings
**Source**: Comment Types\Application Settings\COMMENT TYPES Application Setting.md
**Generated**: 2025-10-09T10:55:16.394Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Comment Types

---

## Documentation Content

# COMMENT TYPES Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/comment_types_param_1.htm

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
COMMENT TYPES Application Setting

Group.  Reservations

Type.  Setting

Application.  PMS

                     S&C

                     ORS

Description.  Default Comment Types to be used.

Property Determination. Un-selecting options prevents additional comments of the un-selected type. Existing comments of that type will remain.

Internal Name. DEFAULT_COMMENT_TYPES

Activation / Inactivation Rules. 

<none>

Available Values.

CASHIER- Displayed on Billing Screen.

 

IN HOUSE- Displayed on Reservation after Check In.

 

RESERVATION- Displayed in Reservation prior to check in.

Note: If RESERVATION is removed from the COMMENT TYPES application settings, the  COPY  PROFILE RESERVATION NOTES TO RESERVATION parameter is automatically set to N.

If the COPY  PROFILE RESERVATION NOTES TO RESERVATION parameter is activated and COMMENT TYPES is not configured for RESERVATION, RESERVATION will be automatically added to COMMENT TYPES.

However, if the COPY PROFILE RESERVATION NOTES TO RESERVATION parameter is not active, you may add or remove RESERVATION to/from the COMMENT TYPES settings without activating the parameter.

 

GENERAL- Displayed in all of the above areas.

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Reservation screen

 

Reservation Search screen

 

In House Search screen

 

Billing screen

Reports & Report Forms.

Reports that include Comments information are:

arrchkinbyroom.rdf

departure_all.rdf

duplicate‑reservations.rdf

gibyroom.rdf

giratecheck.rdf

giratevariance.rdf

gitraces.rdf

gi_authlimit.rdf

gi_c_h.rdf

gi_inhousebycomp.rdf

grprmlist.rdf

guest_preferences.rdf

hk_allstatus.rdf

loyalty_member_stay.rdf

member.rdf

nanoshow.rdf

noshow_ext.rdf

orsresarrdetail.rdf

ovos_arrchkinbyroom.rdf

rescancelbyarrdate.rdf

rescancel.rdf

resrepeatguest.rdf

res_detail.rdf

res_rate_changes.rdf

res_rate_check.rdf

res_with_upgrades.rdf

room_move.rdf

sp_forecast.rdf

Permissions.

Reservation Edit controls access to the Comments field on the Reservation. Reservation Comments View controls availability of the Comments lamp on several screens including the Reservation screen, Reservation Search screen, in House Search screen, etc.

Other Areas.

<none>
