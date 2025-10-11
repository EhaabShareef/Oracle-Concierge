# RESERVATION EDIT Permission

**Topic**: Reservations
**Category**: General
**Source**: Reservations\General\RESERVATION EDIT Permission.md
**Generated**: 2025-10-09T10:55:25.767Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Reservations

---

## Documentation Content

# RESERVATION EDIT Permission

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/reservation_edit_perm.htm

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
RESERVATION EDIT Permission

Permission Group. Reservations

Description. Edit Reservation

Display Name. RESERVATION EDIT

Application Used In. PMS, ORS

Path. Reservation > Update Reservations > Edit

Reservations > Options

Front Desk > Arrivals > Edit

Front Desk > In House > Edit

House Status > Drill down to access reservation

Control F4 > Reservation

Telephone Operator > Resv

Other Permissions.

Application Settings.

Affected Areas. Only being granted this permission does not allow the user to access the Dashboard (Ctrl + F4). The Reservations > Reservation View permission also has to be granted.

Being granted this permission, users can view Cancelled reservations by selecting the Cancelled lamp from the Reservation Search screen or by selecting the Edit button for a canceled reservation from the Update Reservation screen.

The RESERVATION EDIT permission controls user access to all editable fields on the Reservation screen, including the Comments field. When RESERVATION EDIT permission is not granted, the user cannot edit any Reservation screen details, including the Comments. The Comments field drop down arrow is disabled.

The RESERVATION COMMENTS VIEW permission setting has no effect on whether or not the Comments field on the Reservation screen is accessible. The RESERVATION COMMENTS VIEW permission does, however, control the availability of the Comments lamp on several screens, including the Reservation screen (e.g., the Dashboard, the Room Assignment screen, the Room Plan screen, the Waitlist screen and others). If the RESERVATION COMMENTS VIEW permission is granted, the user has access to the Reservation Comments screen from any of these screens where the lamp appears.

Because reservation comments are features on the Reservation screen and are therefore under the control of the RESERVATION EDIT permission, comments on the Reservation Comments screen can be edited only if the RESERVATION EDIT permission is granted to the user. Otherwise, the New, Edit, and Delete buttons on the Reservation Comments screen, when accessed via the Comments lamp, are inaccessible.
