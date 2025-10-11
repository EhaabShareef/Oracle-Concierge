# Check In All

**Topic**: Check
**Category**: General
**Source**: Check\General\Check In All.md
**Generated**: 2025-10-09T10:55:16.210Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Check

---

## Documentation Content

# Check In All

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/pms_check_in_all.htm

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
Check In All

When selecting to check in more than one guest or to do a mass check in from the Room Assignment screen for reservations that have a room number assigned and do not have more than one room, pressing the Check In button initiates the check in routine for the selected reservations. The Check In All screen is displayed.

Check In

The Check In section allows the user to specify which rooms with a certain housekeeping status or to check in reservations that will be arriving between a specific time frame.
Cut Keys

The Cut Keys section is used to specify the options that control generation of room key cards. The information provided on these screens is supplied to the key interface associated with OPERA at your property. (See Cut Keys for details)
Number of Keys

Number of Keys section allows the user to choose how many keys need to be cut for the reservation or if a key needs to be cut for each adult associated to the reservation.
Print Registration Cards

Print registration cards for checked in reservations as follows:

Print registration cards to all group guests - Automatically print a registration card for each guest.
Prompt for each group guest - Prompt to print a registration card for each checked in reservation.
Do not print registration cards to any guest - Do not print registration cards as part of the check-in process.
Note: The value that is selected by default here is determined by the value set for the Reservations>Print Registration at Check In application setting.
Status

Displays the status of each reservation that is being checked in during the mass check in.

Message Examples

When doing a mass check in, OPERA goes through a number of checks and may display some of the following messages.

No room assigned.
If the room status is Dirty at check-in, OPERA issues a warning "Room is dirty. Do you still want to perform the check in? Yes/No." Selecting No aborts the check in, but keeps the room assigned to the guest.
If the property works with the Inspected room status (only with the Rooms Management>Use Inspected Status (Activate the Room Status called Inspected) function set to Yes) and you do a mass check in, OPERA will prompt you with various warnings, if some of the guest rooms have not been inspected.
If you work with room discrepancy (only with the Rooms Management>Discrepant Rooms (Activate Discrepant Room Functionality) function set to Yes) and according to housekeeping the rooms is still occupied (i.e., the room is marked as a Sleep), OPERA displays a warning message before checking in the guest.Buttons

Check In. This option checks in the all of the reservations all at once. Prior to using this function, all of the reservations must have rooms assigned to them and must be for only one room. When selecting the Check In button, all of the reservations that have the same arrival date will be checked in simultaneously. Reservations with different arrival dates will not be checked in. The status of the reservations changes to Checked In once the mass check in has successfully completed.

See Also

Room Assignment
Cut Keys
Print Registration Cards
