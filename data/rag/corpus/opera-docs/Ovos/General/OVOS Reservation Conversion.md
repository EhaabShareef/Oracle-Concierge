# OVOS Reservation Conversion

**Topic**: Ovos
**Category**: General
**Source**: Ovos\General\OVOS Reservation Conversion.md
**Generated**: 2025-10-09T10:55:23.517Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Ovos

---

## Documentation Content

# OVOS Reservation Conversion

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/ovos_res_conversion.htm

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
OVOS Reservation Conversion

The conversion utility is normally used during the initial implementation of OVOS. If there are existing reservations for owners or auth. users that are supposed to be used as Owner reservations, this utility allows you to convert rental reservations to owner reservations and is available from the Utilities>Data>OVOS Reservation Conversion menu option. This utility will only display when the OPV_<version number> OPERA Vacation Ownership System license code is active.

Note: The Owner Exceptions report provides a summary of reservation exceptions. For additional information on this report, refer to the Reports guide.
Convert Owner Reservations Screen

Results Grid

X. An X in this column indicates that the record is selected.

Name. The name of the guest attached to the reservation.

Arrival. Displays the arrival date for the reservation.

Departure. Displays the departure date for the reservation.

Unit. Displays the unit number the guests are to stay in for the reservation.

Room Type. Displays the type of room that is attached to the reservation.

Rate Code. Displays the rate code attached to the reservation.

Type. Displays if the reservation is for an Owner or Auth. User.

Conf. No. Confirmation number for the reservation.

#. Displays the number and color of why the reservation needs to be converted and what the reservation will be converted to when the Convert button is selected. See the number references below for a description as to what each number that can be displayed represents.

1 - (Blue) Owner/Auth. User reservation with no room - will be converted to rental reservation

2 - (Salmon) Owner/Auth. User reservation in hotel room - will be converted to rental reservation

3 - (Pink) Rental reservation in owner room only - Cannot be converted. Manually move to a different room

4 - (Yellow) Auth. User has Owner reservation - will be converted to Auth. User reservation

5 - (Green) Owner has Auth. User reservation - will be converted to Owner reservation

6 - (Purple) Guest has an Owner reservation for hotel/rental room - will be converted to Rental reservation

7 - (Grey) Guest has an Auth. User reservation for hotel/rental room - will be converted to Rental reservation

8 - (Dark Grey) Guest has an Owner reservation for Owner only room - will be converted to Rental reservation. Manually move to a different room

9 - (Dark Green) Guest has an Auth. User reservation for Owner only room - will be converted to Rental reservation. Manually move to a different room

10 - (Aqua) Owner has a rental reservation (conversion not necessary) - will be converted to Owner reservation

11 - (Aquamarine) Auth. User has a rental reservation (conversion not necessary) - will be converted to Auth. User reservation

Buttons

All. Select to choose all of the reservations in the Search Results Grid.

None. Select to un-select all of the reservations that have been selected in the Search Results Grid.

Resv. Select to see the reservation details for the highlighted reservation.

Contract. Select to see the contract for the highlighted reservation.

Convert. Select to convert the selected reservations.

Close. Select to close out of the Convert Owner Reservations functionality.
