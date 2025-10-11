# Reservations for Repeat Guests (resrepeatguest with RES32.FMX)

**Topic**: Reservations
**Category**: General
**Source**: Reservations\General\Reservations for Repeat Guests (resrepeatguest with RES32.FMX).md
**Generated**: 2025-10-09T10:55:25.836Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Reservations

---

## Documentation Content

# Reservations for Repeat Guests (resrepeatguest with RES32.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/resrepeatguest_res32.htm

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
Reservations for Repeat Guests (resrepeatguest with RES32.FMX)

The Reservations for Repeat Guests report displays reservations for the specified Arrival Date range that have an attached profile that have stayed at your property at least one time. To display on the report, the reservation has to be in a RESERVED or DUE IN status.

From Date / To Date. Select a date range that encompasses the entire arrival dates of repeat guests.

Booked. Only include stays where the Contact profile was attached as the Reservation Contact to the Reservation from the table CONTACT_STAT_DAILY.

Stayed. Only include stays where the Contact profile stayed in the hotel (was the GUEST_NAME_ID on RESERVATION_NAME from the table PROFILE_STAT_DAILY).

Both. Include all stays.

The Booked/Stayed/Both filters only affect the reservations where the Guest Name is also a contact.
