# Profile Productivity Statistics-Detailed (profile productivity detailed with PRF5.FMX)

**Topic**: Profiles
**Category**: Reports
**Source**: Profiles\Reports\Profile Productivity Statistics-Detailed (profile_productivity_detailed with PRF5.FMX).md
**Generated**: 2025-10-09T10:55:24.592Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Profiles

---

## Documentation Content

# Profile Productivity Statistics-Detailed (profile_productivity_detailed with PRF5.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/profile_productivity_detailed_help.htm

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
Profile Productivity Statistics-Detailed (profile_productivity_detailed with PRF5.FMX)

The Profile Productivity Statistics Detailed Report allows a means of printing a detailed breakdown of each reservation that comprised the production for a specific profile. The report may only be printed for one profile at a time.

Note: When the OPR <version number> ORS license code is active, the Select Property screen appears prior to the PRF5.FMX screen. Choose the property you want to view and select the OK button. The PRF5.FMX screen appears.

The output will group the Reservations by Room Class, if the Room Class functionality is activated. The reservations are then sorted in date order. The report output displays Room Class, Room Number, Room Type, Primary Profile on the Reservation, Reservation Status, Arrival Date, Departure Date, Reservation Nights, Room Revenue, F&B Revenue, Other Revenue, Total Revenue, and Non Revenue. If this report is run for an entire year range, the columns will match exactly with those on the summary tab of the Profile History screen. The same can be said for the information displayed on the main History screen, just be careful that the same reservation is being compared.

Note: For manually transferred revenue to another reservation, this revenue applies to the profile for the reservation that the revenue was routed to.

When reading this report, there are notable differences when comparison between the Profile History Tab, profile_productivity_detailed and profileproductivitystat is being done. Balancing of the three is possible when it is understood what the figures represent and when using the appropriate columns.

Uses two views depending on the Profile type.
Individual and Contacts - ‘pms_guest_history_resv_view1.’
All other Profile types- ‘pms_history_reservation_view1’
Includes current days postings. This means a comparison to the profileproductivitystat report should not be conducted when a profile is still in house or has departed today as the profileproductivitystat does not reflect today’s postings until the night audit is run.
Includes manually added and Legacy system statistics.
Reflects No Show Reservations (not Rooms). Thus, compare to the “No Show Res” column on the Summary screen within Profile History and not the No Show Rooms column.
Reflects Cancellation Reservations (not Rooms). Thus, compare to the “Cancel Res” column on the Summary screen within Profile History and not the Cancel Rooms column.
Routing to another room or PM will only show the revenue under the routed to reservation.
Revenue posted to a Passerby or within an AR account is not reflected.
The ‘Nights’ column will show Reservation Nights (not Room Nights) to be consistent with the Nights on the Summary screen of the Profile History Tab.Filter

Name. Select the drop down button to display the Profile Search screen and select a guest profile.

Note: A name must be selected in order to run the report.

Market Code. Select specific market codes to display any reservations for the selected profile that meet the date and market code filter criteria on the report. The market code that exists on the reservation on the day of checkout, or if checked in on the business date will be the market code taken into consideration for the report.
