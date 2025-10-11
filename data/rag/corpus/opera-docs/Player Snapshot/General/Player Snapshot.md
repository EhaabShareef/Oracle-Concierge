# Player Snapshot

**Topic**: Player Snapshot
**Category**: General
**Source**: Player Snapshot\General\Player Snapshot.md
**Generated**: 2025-10-09T10:55:23.940Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Player Snapshot

---

## Documentation Content

# Player Snapshot

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/gaming_player_snapshot.htm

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
Player Snapshot

The Player Snapshot screen allows you to display a summary of comp and reservation information related to current, future, and past stays by guests who have a Patron Tracking System (PTS) player ID. This screen is available when the Comp Accounting license (OPP_GCA) is active.

Note: Guests have a player ID if their profiles are associated with the membership program specified by the Comp Accounting>PTS Membership Type application setting.

Besides providing an overview of information related to guests who have player IDs, the Options menu available from the Player Snapshot screen gives you direct access to additional profile, reservation, billing, and transaction routing details related to the guest stay. From the Player Snapshot screen you can, for example, determine which guests are scheduled to arrive on a given date; then you can go directly to the guest Routing screens to set up comp routing prior to their arrival. You can also use this screen as a starting point to modify reservation information for a guest (such as departure date or room assignment). The screen lets you easily check the current comp balances for in- house guests.

To access the Player Snapshot screen, select Comp Accounting>Player Snapshot.
Player Snapshot Screen Search Criteria

Name. Enter the guest's complete last name or the first part of the guests last name.

Room No. Enter the guest's room number or select the down arrow to choose from a list of room numbers. Multiple rooms may be selected.

Player ID.  Enter the Player ID number assigned to the guest by the PTS.

VIP Status. Select the down arrow to choose from a list of available VIP status codes. Multiple VIP statuses may be selected.

Comp Balance From / To. Enter a value in the Comp Balance From field to display only those guests with a comp balance (a total amount of charges transferred to comp) equal to or greater than the entered amount. Enter a Comp Balance To value to establish a lower limit to the search. Enter the same amount in both fields to search only for guests with that specific comp balance.

Balance From / To. Enter a value in the Balance From field to display only those guests with a balance (a total amount of charges not transferred to comp) equal to or greater than the entered amount. Enter a Balance To value to establish a lower limit to the search. Enter the same amount in both fields to search only for guests with that specific comp balance.

Property / All Properties. Select the down arrow to choose the property to search for guests. Select the All Properties check box to search at all properties (this is the default). (These options are available if the OPERA multi-property license code OPP_MHT3 is set to Y.)

Reservation Status. Select the check boxes that correspond to the reservation statuses to search.

Checked Out - Search for guests who have already checked out.
Due Out - Search for guests whose departure date is today.
Stay Overs - Search for guests whose departure date has passed, but who have not checked out. This check box is selected by default.
Arrivals/Date From - Search for guest by arrival date The Date From field becomes active when you select the Arrivals check box. The search will start from this date and extend into the future. The default arrival date is today's date, but you may also search from any future or past arrival date. To enter a date, select the calendar tool or enter the date manually.Buttons

Highlight a guest record and select the Player St... button to go to the Player Statistics screen for that guest.

Highlight a guest record and select the Options button to display Player Snapshot Options menu. This menu gives you fast access to frequently used OPERA functions. The following choices are available:

Billing  - Display the Billing screen for the selected guest (available for in-house guests only). Use this screen to post transactions and to review and manage the guest's folio.
Profile  - Display the guest's Profile screen. Use this screen to review and edit guest profile details, including credit card and membership information.
Reservation  - Display the Reservation screen for the selected guest. This screen allows you to view and edit reservation details such as stay dates, room assignment, preferred payment method, etc.
Routing  - Display the guest's Routing screen. Use the Routing screen to set up and edit routing instructions, including comp routing, for the guest.Player Snapshot Screen Fields

Property. The property code of the property where the guest is staying. (This column is available if the OPERA multi-property license code OPP_MHT3 is set to Y.)

Room. The room assigned to the reservation.

Name. The name of the guest.

Arrival. The reservation arrival date.

Departure. The reservation departure date.

Comp. Balance. Total amount of charges for transactions transferred to comp.

Balance. The total amount of charges for transactions other than comp transactions.

Player ID. The player ID assigned to this guest by the PTS.

VIP. The VIP code attached to the guest profile, if any.

Status. The reservation status (e.g., CHECKED-IN, DUE OUT).

See Also

Memberships Setup
Enrollment
Comp Transaction Routing
