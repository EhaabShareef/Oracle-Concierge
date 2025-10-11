# Reservation Access Control

**Topic**: Reservations
**Category**: General
**Source**: Reservations\General\Reservation Access Control.md
**Generated**: 2025-10-09T10:55:25.704Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Reservations

---

## Documentation Content

# Reservation Access Control

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/reservation_access_control_23852.htm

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
Reservation Access Control
Prerequisites
Application Settings

The following application setting must be set to Y for this feature to be available under Setup > System Configuration > Reservations > Reservation Access Control > Changeable Fields:

Reservations > Functions > Reservation Access Control application setting
If the ORS license code is not active, this option is available in PMS when the Membership > Award Redemption application function is set to Y.Permissions

The following permissions must be granted for users to have access to the Reservation Changeable Fields screen as well as override Rate Access Exclusion limitations:

Reservations > Changeable Fields Override permission
Reservations Config. > Access Control Configuration permission
Access the Reservation Changeable Fields screen in PMS or ORS/OCIS by selecting Setup > Configuration > Reservations > Reservation Access Control > Changeable Fields. The Reservation Changeable Fields screen allows you to configure the Reservation Screen by choosing from a list of the most common fields on the Reservation Screen you want to make available for editing or modification even when a reservation is protected through Rate Access Exclusion.

To choose which fields you want to make available for modification/editing on the Reservation Screen, highlight a field from the Available list on the left-side of the screen and select the Add button to move the highlighted field into the Selected list on the right.
Search Criteria

Condition. Select the down arrow and choose a condition from the list of values. Available values are ACCESS EXCLUDED and AWARD REDEMPTION. Select ACCESS EXCLUDED to define the fields which can be edited when the reservation is Access Excluded (ORS Only). Select AWARD REDEMPTION to define the fields which can be edited when the reservation is an Award Redemption reservation (ORS and PMS).
