# Propagation of Specials, Features, Preferences and Comments from the Profile to the Reservation

**Topic**: Propagation Specials
**Category**: General
**Source**: Propagation Specials\General\Propagation of Specials, Features, Preferences and Comments from the Profile to the Reservation.md
**Generated**: 2025-10-09T10:55:24.706Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Propagation Specials

---

## Documentation Content

# Propagation of Specials, Features, Preferences and Comments from the Profile to the Reservation

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/propagation_of_data_from_profile_to_reservation.htm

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
Propagation of Specials, Features, Preferences and Comments from the Profile to the Reservation

For New Reservations (before the reservation is saved): If you switch the profile attached to the reservation (this can only be done before the reservation is saved), or if you modify the specials, features, preferences, or comments belonging to the profile that is attached to the reservation, these elements will propagate to the reservation only if the associated field is blank. This behavior is necessary because existing information in any of these fields may have been manually entered and should therefore supersede (and not be overwritten by) any data provided by default. However, if you remove specials, features, preferences, or comments information from the reservation and then modify the profile, changed fields will automatically be populated with the new data upon returning to the reservation.

For Existing Reservations (after the reservation is saved):  If you modify the specials, features, preferences, or comments belonging to the profile that is attached to the reservation, these elements will automatically propagate to the reservation only if the associated reservation field is blank. If specials, features, preferences, or comments exist, these fields will not automatically populate when corresponding information is changed on the profile.

See Also

Reservation Screen
