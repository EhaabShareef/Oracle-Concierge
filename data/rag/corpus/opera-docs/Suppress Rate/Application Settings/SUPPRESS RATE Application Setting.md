# SUPPRESS RATE Application Setting

**Topic**: Suppress Rate
**Category**: Application Settings
**Source**: Suppress Rate\Application Settings\SUPPRESS RATE Application Setting.md
**Generated**: 2025-10-09T10:55:27.714Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Suppress Rate

---

## Documentation Content

# SUPPRESS RATE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/suppress_rate_param.htm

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
SUPPRESS RATE Application Setting

Group.  Rates

Type.  Function

Application.  PMS

                    ORS (Global)

Description. Activate Suppress Rate Functionality

Property Determination. When this application function is set to Y and a rate code has been selected as suppress rate (Suppress Rate checkbox selected on Rate Code Setup screen), instead of populating and displaying the rate amount, an "SR" displays in the field everywhere the rate amount would otherwise display. This makes the rate code confidential to everyone who does not have the permission RESERVATION>VIEW SUPPRESSED RATE DETAILS.

Activation / Inactivation Rules. 

<none>

Available Values.

Y- Yes

N- No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Main>Reservations>Reservation Details

F5 >Rate Query

Reservation Options>Rate Information

Reservation Options>Shares

Configuration>Rate Management>Rate Classifications>Rate Codes

Reservations>Blocks>Business Block

Reservations>Quick Business Block

Reservations>Blocks>Business Blocks>Edit>Reservation

Reservations>Blocks>Business Blocks>Edit>Grid

Reports & Report Forms.

<none>

Permissions.

RESERVATION>VIEW SUPPRESSED RATE DETAILS permission is verified when Suppress Rates is active. If permission is granted, users can view rate details for suppressed rates.

Other Areas.

<none>
