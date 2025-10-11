# VIEW SENSITIVE INFORMATION ON PROFILE Permission

**Topic**: Sensitive Information
**Category**: General
**Source**: Sensitive Information\General\VIEW SENSITIVE INFORMATION ON PROFILE Permission.md
**Generated**: 2025-10-09T10:55:27.155Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Sensitive Information

---

## Documentation Content

# VIEW SENSITIVE INFORMATION ON PROFILE Permission

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/26180.htm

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
VIEW SENSITIVE INFORMATION ON PROFILE Permission

Permission Group. PROFILES

Description. View Passport Number, ID Number, and Date of Birth profile information.

Internal Name. PROFILE ID NUMBER VIEW

Application Used In. PMS, ORS, S&C

Path. Reservations > Profiles

Reservations > Profiles > Edit

Reservations > Profiles > Edit > Options > Merge button

Reservations > Profiles > Edit > Options > Enrollment button

Reservations > Profiles > Lookup

Reservations > New Reservation

Reservations > Update Reservation > Edit

Dashboard 2 (CTRL+F4)

ORS > Profiles > Suspended Profiles

Miscellaneous > Police

Miscellaneous > User Activity Log

Profiles > Suspended Profiles > Suspended Profile Matches (ORS Three-Panel Merge screen)

Sensitive information shows on reports that are not printed from Miscellaneous > Reports (for example, registration card) when you have this permission granted. Passport Number, ID Number, and Date of Birth (if the property is included in a schema that has properties in Korea [KR] country mode and you have initiated/completed the associated encryption process) are masked and do not show on customizable reports, data extraction, exports, OPERA SQL, and OPERA Simple Reports.

Passport Number, ID Number and Date of Birth (if the property is included in a schema that has properties in Korea [KR] country mode and you have initiated/completed the associated encryption process), as applicable, are masked on the following reports:
Passport Number

Membership Pre-Check In (arrprecheckinmem)
Folio Tax - Style 01 (foliotax_01)
Folio Tax Revenue (foliotax_revenue)
Police Report (police_report2)
Police (police_report)
Duplicate Profile (prduplicateprofile)
Property Details (ors_property)
profile.fidelio.1.2
profile.fidelio.2.0
profile.fidelio.3.0ID Number

Membership Pre-Check In (arrprecheckinmem)
Automerge (automerge)
Folio Tax Revenue (foliotax_revenue)
Police Report (police_rec_rdf)
Profile Production Statistics (profileproductivitystat)
Profile Productivity Detailed (profile_productivity_detailed)
Schedine (schedine)
Stay Data Analysis Report (stayanalysis)
Room Revenue Analysis Report (stayanalysis2)Date of Birth

Guest Birthday Report (pr_birthday)
Detailed Profile Report (rep_detlprof)
Schedine Report (schedine)
Duplicate Profile Report (prduplicateprofile.rep)
