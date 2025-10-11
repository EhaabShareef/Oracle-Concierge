# ROLLING NOSHOW PREFERENCE Application Setting

**Topic**: Rolling Noshow
**Category**: Application Settings
**Source**: Rolling Noshow\Application Settings\ROLLING NOSHOW PREFERENCE Application Setting.md
**Generated**: 2025-10-09T10:55:26.417Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Rolling Noshow

---

## Documentation Content

# ROLLING NOSHOW PREFERENCE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/rolling_noshow_preference_param.htm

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
ROLLING NOSHOW PREFERENCE Application Setting

Group.  RESERVATIONS

Type.  Setting

Application.

PMS

ORS

OVOS

Description. Select to No Show the Reservation on the Last Night of the Guest Stay or change the Reservation to a Day Use Reservation to No Show that night.

Internal Name. ROLLING_NOSHOW_PREFERENCE

Property Determination. Defining a value for this application setting gives the property flexibility to choose which way they would like OPERA to handle Rolling Noshow Reservations.

Activation / Inactivation Rules. 

<none>

Available Values.

Last Night

No Show Day Use

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

This application setting works in conjunction with the  Reservations>Rolling No Show application setting and the value defined for it. The Rolling No Show setting allows for the selection of the reservation types that will be handled with the rolling no show functionality.

Note: If a value is defined for the Rolling No Show setting, then No Show Day Use will be set for this setting by default.

Affected Areas

Menus / Screens / Fields.

<none>

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

<none>

The following lists how the Rolling No Show functionality will work based on the value set for the Reservations>Rolling No Show Preference application setting.

Note: Rolling No Show functionality allows for Reservations not to be automatically no showed during End of Day. Instead the arrival date will be automatically extended to the next day until  the departure day is reached.

Last Night

A reservation with an Arrival Date of 01/01 and a Departure Date of 01/06. After Rolling No Show from 01/01 to 01/02, up to the last night of the stay (01/05), the reservation will be No Showed on 01/05.

No Show Day Use

A reservation with an Arrival Date of 01/01 and a Departure Date of 01/06. After Rolling No Show from 01/01 to 01/02, up to the last night of the stay (01/05). When Rolling No Show from 01/05 to 01/06, on 01/06 the reservation will become a Day Use Reservation and will be No Showed that night of 01/06.
