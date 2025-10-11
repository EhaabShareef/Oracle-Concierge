# Membership Pre-Check In (arrprecheckinmem with GEN1.FMX)

**Topic**: Membership
**Category**: General
**Source**: Membership\General\Membership Pre-Check In (arrprecheckinmem with GEN1.FMX).md
**Generated**: 2025-10-09T10:55:21.811Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Membership

---

## Documentation Content

# Membership Pre-Check In (arrprecheckinmem with GEN1.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/arrprecheckinmem_help_1.htm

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
Membership Pre-Check In (arrprecheckinmem with GEN1.FMX)

The layout and content of the report output was developed for IHG.

The Membership Pre-Check In Report will display those Reservations not yet checked in, and have active Membership attached to the Reservation. Only the Primary Address and Phone Number will be displayed.

On the report output, the Passport No. value will be pulled from the field ‘Passport’ on the Profile.  If the Passport field is not populated, the report will pull from the field ‘ID_NUMBER’.  This field must be screen painted on the Profile form.

Note: When the Passport/ID Number View permission is not granted to the user, then the Passport/ID Number will be masked with Xs except for the last two numbers.

On the report output, the Passport Place value will be pulled from the field ‘ID_PLACE’.  This field must be screen painted on the Profile form.

On the report output, the Nationality value we be pulled from the field ‘Nationality’ on the Profile.

On the report output, the Country value will be pulled from the field ‘Country’ on the Profile, unless the configuration mode =’SCH’.  When configuration mode = ‘SCH’, the value if the Country column is pulled form field ‘UDFC30’.  This field must be screen painted on the Profile form.
GEN1.FMX Selection Criteria

Arrival Date.  The From date cannot be less than the current business date.  If the current business date is included in the filter, the report output will only include those reservations not yet checked in.

Membership Type.  Multi Select LOV of all Active Membership Types.  Default is ALL.
