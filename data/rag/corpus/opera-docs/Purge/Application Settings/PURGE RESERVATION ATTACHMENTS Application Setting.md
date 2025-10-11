# PURGE RESERVATION ATTACHMENTS Application Setting

**Topic**: Purge
**Category**: Application Settings
**Source**: Purge\Application Settings\PURGE RESERVATION ATTACHMENTS Application Setting.md
**Generated**: 2025-10-09T10:55:24.988Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Purge

---

## Documentation Content

# PURGE RESERVATION ATTACHMENTS Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/purge_reservation_attachments_param.htm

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
PURGE RESERVATION ATTACHMENTS Application Setting

Group.  RESERVATIONS

Type.  Setting

Application.

PMS

ORS

Description. Number of days to purge the Reservation Attachments.

Internal Name. PURGE_RESERVATION_ATTACHMENTS

Property Determination. The value entered in this application setting determines the number of days an attachment will be linked to a reservation before it is purged out of the system. The attachment can only be purged for reservations that are Checked Out, Canceled, or are a No Show.

Activation / Inactivation Rules. 

<none>

Available Values.

Only 1 of the following 4 values can be defined for this application setting. Trying to manually enter a different value will not be allowed.

Blank - Reservation Attachments will never be purged.

30 Days (Default)

90 Days

180 Days

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

Application setting is only available when the General>File Attachments application function is set to Y.

Affected Areas

Menus / Screens / Fields.

Reservation Screen

Reservation Search

Dashboard 1

Dashboard 2

Dashboard 3

OVOS Dashboard

Arrivals

In-House Guests

Reports & Report Forms.

<none>

Permissions.

General>New File Attachment

General>Edit File Attachment

General>Delete File Attachment

Notes.

This application setting will only be for Reservation Attachments only. This does not have any effect on Profile Attachments.
