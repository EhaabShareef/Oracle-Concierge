# POPULATE PRIMARY PROFILES FOR NEW RESERVATIONS Application Setting

**Topic**: Populate Primary
**Category**: Application Settings
**Source**: Populate Primary\Application Settings\POPULATE PRIMARY PROFILES FOR NEW RESERVATIONS Application Setting.md
**Generated**: 2025-10-09T10:55:23.997Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Populate Primary

---

## Documentation Content

# POPULATE PRIMARY PROFILES FOR NEW RESERVATIONS Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/populate_primary_profiles_for_new_reservations_param.htm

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
POPULATE PRIMARY PROFILES FOR NEW RESERVATIONS Application Setting

Group.  RESERVATIONS

Type.  Parameter

Application.  PMS

                     S&C

                     ORS (Global)

Description.   Populate Primary Company, Travel Agent, and Source profiles for the Individual for New Reservation creation.

Internal Name. POPULATE_PRIMARY_PROFILES_RESERVATIONS

Property Determination. This parameter adds a company, source, and/or travel agent profile to the reservation once set up on an individual guest profile via Relationships. When the individual profile is selected for a rate query or directly on a new reservation, OPERA checks if there are any relationships with companies, travel agents, and/or sources for the individual profile; if so, OPERA populates the primary for each type into the rate query or to the reservation.

Note: This parameter populates a company, travel agent, and/or source profiles only for reservations that are being made for a guest whose profile is an Individual profile.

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

Reservation screen, Rate Query screen

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
