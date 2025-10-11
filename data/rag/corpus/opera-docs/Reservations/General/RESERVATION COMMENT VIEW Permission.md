# RESERVATION COMMENT VIEW Permission

**Topic**: Reservations
**Category**: General
**Source**: Reservations\General\RESERVATION COMMENT VIEW Permission.md
**Generated**: 2025-10-09T10:55:25.727Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Reservations

---

## Documentation Content

# RESERVATION COMMENT VIEW Permission

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/reservation_comment_view_perm.htm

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
RESERVATION COMMENT VIEW Permission

Description. View Reservation Comments

Display Name. RESERVATION COMMENT VIEW

Application Used In. PMS, S&C, ORS, OVOS

Path. Reservations > New > Comments

Reservations > Update > Comments

The RESERVATION EDIT permission controls user access to all editable fields on the Reservation screen, including the Comments field. When the permission is not granted, the user cannot edit any Reservation screen details, including the Comments. The Comments field drop down arrow is disabled.

The RESERVATION COMMENTS VIEW permission setting has no effect on whether or not the Comments field on the Reservation screen is accessible. The RESERVATION COMMENTS VIEW permission does, however, control the availability of the Comments lamp on several screens, including the Reservation screen (e.g., the Dashboard, the Room Assignment screen, the Room Plan screen, the Waitlist screen and others). If the RESERVATION COMMENTS VIEW permission is granted, the user has access to the Reservation Comments screen from any of these screens where the lamp appears.

Because reservation comments are features on the Reservation screen and are therefore under the control of the RESERVATION EDIT permission, comments on the Reservation Comments screen can be edited only if the RESERVATION EDIT permission is granted to the user. Otherwise, the New, Edit, and Delete buttons on the Reservation Comments screen, when accessed via the Comments lamp, are inaccessible.
