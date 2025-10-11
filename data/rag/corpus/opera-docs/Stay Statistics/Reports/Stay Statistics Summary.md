# Stay Statistics Summary

**Topic**: Stay Statistics
**Category**: Reports
**Source**: Stay Statistics\Reports\Stay Statistics Summary.md
**Generated**: 2025-10-09T10:55:27.635Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Stay Statistics

---

## Documentation Content

# Stay Statistics Summary

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/cis_history_tab_01a.htm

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
Stay Statistics Summary

The Stay Statistics Summary - Yearly screen is available for profiles with stay history in PMS, ORS, S&C, and SFA. When stay history is available, the Stay Stats lamp displays on the Account, Contact, and Profile screens. Selecting the Stay Stats lamp opens the Stay Statistics Summary - Yearly screen. This screen can also be accessed by selecting the Stay Statistics button on the Profile Options menu.

The Stay Statistics Summary - Yearly screen is a year-by-year overview of stay information for the current profile. The summary includes booking activity at all properties. "Drill down" features allow you to focus on a specific year, a specific property, and individual stays.

Stay Statistics Summary - Yearly Screen

Name. The profile name.

Include Passerby. Select this option to include passerby history and revenue information.

Contact. Available when Stay Stats has been selected from a contact profile. Select this check box if you want to choose a profile role for the contact. The Profile Role LOV displays.

Profile Role. This is only available for contact profiles. Select the down arrow to choose a profile role from the list of values. A profile role can be selected to filter the stay history by the way the contact profile is linked to stays. The following profile roles are available from the list:

Guest - If Guest is selected, stay statistics will display for which the profile is linked to stays as a guest.
Account Contact - If Account Contact is selected, stay statistics will display for which the profile is linked to stays as an account contact.
Agent Contact - If Agent Contact is selected, stay statistics will display for which the profile is linked to stays as a reservation contact.
Reservation Contact - If Reservation contact is selected, stay statistics will display for which the profile is linked to stays as an account contact.
Reservation Billing Contact - If Reservation Billing Contact is selected, stay statistics will display for which the profile is linked to stays as a reservation billing contact.
For each year, the following information is provided.

Year. The calendar year for which the stay information is displayed. By default this is arranged by current year, descending to earlier years.

Booked. Total number of reservations booked.

Stays. Number of individual stays.

Nights. Number of nights stayed.

Cancels. Number of cancellations.

NoShows. Number of no shows.

Total. Total revenue realized from this account for the year.
Buttons

Request. Select to send a business event to request all of the Stay Records from subscribed databases for that profile to be sent to OXI. If any Stay Records for the profile are missing, then selecting this would update the stay records and any missing records would be inserted.

Note: The Request option is available in ORS and also when Configuration Mode = GHA. In ORS, the Stay Records for the Profile are pulled from PMS. But when in GHA Mode, the Stay Records for the Profile are pulled from ORS/OCIS.

Distribute. (Only available for Individual profiles) Select to generate Business Events for stay records at all subscribed databases for the profile. The subscribed databases will respond by sending stay records from all properties for this particular profile, and the stays will be attached to the profile's membership.

Details. Select to open the Stay Statistics by Property screen for the highlighted year. This is a property-by-property breakdown of booking activity. From this screen you can choose a property and date range and then access the Detail Stay Statistics screen, which provides detailed information about individual stays.

See Also

Stay Statistics by Property
Detail Stay Statistics
Show Me

 Requesting Stay Records for a Profile
