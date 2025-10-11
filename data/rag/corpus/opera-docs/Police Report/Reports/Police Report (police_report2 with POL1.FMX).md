# Police Report (police report2 with POL1.FMX)

**Topic**: Police Report
**Category**: Reports
**Source**: Police Report\Reports\Police Report (police_report2 with POL1.FMX).md
**Generated**: 2025-10-09T10:55:23.988Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Police Report

---

## Documentation Content

# Police Report (police_report2 with POL1.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/police_report2_help.htm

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
Police Report (police_report2 with POL1.FMX)

The Police Report was created to adhere to legal reporting requirements for those properties located in Portugal.

The properties are required to print a report for all arrivals and departures of the day with the a.m. information on a daily basis. Accompanying guests on a reservation will be included on the report output.

The report displays only those guests that are checked in, not due in or already departed.

The report output is grouped by Nationality, and will display the Room number, Last Name, First Name, Country, Birth Date, Place of birth, Passport, Date of Issue, City of Issue, and Departure Date or Arrival Date.

Note: When the Profiles>View Sensitive Information on Profile permission is not granted to the user, then the Passport/ID Number will be masked with Xs except for the last two numbers.

The following fields will need to be screen painted to the Reservation screen for the report output to be populated for those values:

Birth Place (BIRTH_PLACE)
Passport (ID_TYPE)
Date of Issue (ID_DATE)
City of Issue (ID_PLACE)
Selection Criteria
Arrival Report. Will print all scheduled Arrivals for the date selected.

Departure Report. Will print all schedule Departures for the date selected.
