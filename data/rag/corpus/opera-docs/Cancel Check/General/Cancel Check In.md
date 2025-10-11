# Cancel Check In

**Topic**: Cancel Check
**Category**: General
**Source**: Cancel Check\General\Cancel Check In.md
**Generated**: 2025-10-09T10:55:15.652Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Cancel Check

---

## Documentation Content

# Cancel Check In

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/cancel_check_in.htm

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
Cancel Check In

You can cancel a checked-in reservation if the guest has checked in today and does not have a balance. For example, the wrong guest was checked-in. Select the Front Desk > In House Guest Search. The following screen appears.

After you have selected the Front Desk > In House Guest Search screen > Cancel Check In function, OPERA displays the message Are you sure? Yes/No. If you select Y, the message Block room <roomnumber of guest>? Yes/No appears. OPERA prompts if the room number should stay assigned to the guest. After answering this question, the system gives you the possibility to change the room status to dirty with the message Change room status to dirty? Yes/No. If the Rooms Management > Inspected Status (Activate the Room Status called Inspected) function is set to Y, you receive the choice of changing the room status to dirty, to clean or to leave the room status unchanged. After this message, the cursor returns to the Room Number or Name prompt (depending on your previous selection) and you can select another checked-in guest for changes.

To cancel a checked-in reservation from the Reservation List grid:

From the In House guest list, select the guest name.
Select the Cancel C.I. button. A confirmation message screen appears.
Select Yes, and a confirmation message screen appears asking if you want to change the room status.
Select Yes to change the room status to Dirty, or No to keep the same room status. A confirmation message screen appears prompting if you want to block the room number.
Select Yes or No. The check in is canceled.
Once a cancel check in has occurred, the reservation of the guest is restored. The reservation is no longer displayed on the In House Guests screen, and the status of the reservation changes to Expected.

If you select to cancel the check in for a Shared Reservation, OPERA displays a list of values with all the sharers and their reservation status. You have the option of canceling all checked in sharers or you can cancel the check in for the sharer on which your cursor is positioned. After making your selection, OPERA prompts you for the room status.

OPERA will automatically unlink any virtual numbers assigned to an in house guest if you cancel the check in. This function is applicable only when the OPP_VNS Virtual Numbers add-on license code is marked as Active.

See Also

Shares
Virtual Numbers
