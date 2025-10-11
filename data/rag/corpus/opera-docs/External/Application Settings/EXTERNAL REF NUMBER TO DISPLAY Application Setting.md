# EXTERNAL REF NUMBER TO DISPLAY Application Setting

**Topic**: External
**Category**: Application Settings
**Source**: External\Application Settings\EXTERNAL REF NUMBER TO DISPLAY Application Setting.md
**Generated**: 2025-10-09T10:55:19.242Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: External

---

## Documentation Content

# EXTERNAL REF NUMBER TO DISPLAY Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/external_ref_number_number_to_display_param.htm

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
EXTERNAL REF NUMBER TO DISPLAY Application Setting

Group.  RESERVATIONS

Type.  Setting

Application.

PMS

S&C

ORS

OVOS

Description. External Reference Number to display in reservation's "CRS No" / "ALT ID" field.

Internal Name. EXTERNAL_REF_NUMBER_TO_DISPLAY

Property Determination. When multiple external reference numbers exist on a reservation record, the external reference number to display on the RSEDIT form should be conditionally defined.

FIRST CHECK:
- If there is an external reference number where the external_references.external_reference_type is equal to the insert user for the reservation record, then display that external reference number on the reservation record.

SECOND CHECK:
- Select a value for this parameter to designate which external reference number will display based upon interface type.
- if the first check fails, then check this parameter and display the external reference number where the interface defined in this parameter is equal to the external_references.external_reference_type

THIRD CHECK;
- If the first and second check fail to return a record, then display the external reference number where external_references.external_reference_type = 'GUESTID'

Activation / Inactivation Rules. 

<none>

Available Values.

OXI Interfaces configured for the property.

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Reservation created through interface - reservation received from external system.

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
