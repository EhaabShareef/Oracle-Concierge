# PACKAGE FOR CRIB Application Setting

**Topic**: Packages
**Category**: Application Settings
**Source**: Packages\Application Settings\PACKAGE FOR CRIB Application Setting.md
**Generated**: 2025-10-09T10:55:23.676Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Packages

---

## Documentation Content

# PACKAGE FOR CRIB Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/package_for_crib_param.htm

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
PACKAGE FOR CRIB Application Setting

Group.  RESERVATIONS

Type.  Setting

Application.

PMS

ORS (Property)

Description. Package Code used for Cribs.

Internal Name. PACKAGE_FOR_CRIB

Property Determination. When selecting a Package Code for this application setting, this package will automatically be attached to a reservation to indicate that an extra crib needs to be placed into the room, depending on the number of children attached to the reservation and the Max Occupancy configured for the room.

Activation / Inactivation Rules. 

<none>

Available Values.

Configured Package Codes for Cribs.

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

This application setting is available when the Rates>Rates By Defined Buckets application function is set to Y.

The age range that will define if the package attached to the reservation should be a Crib or Extra Bed is defined by the Rates>Min Age Rate Bucket 1 and Rates>Max Age Rate Bucket 1 application settings. If the age falls within this range, then it will be a Crib package and all other ages will receive and Extra Bed package.

Affected Areas

Menus / Screens / Fields.

Reservation creation

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

When the Reservations>Item Inventory application function is set to Y, an inventory item and trace text will need to be created for the CRIB and attached to the package that is selected for this setting.
