# RESERVATION UPSELL Application Setting

**Topic**: Reservations
**Category**: Application Settings
**Source**: Reservations\Application Settings\RESERVATION UPSELL Application Setting.md
**Generated**: 2025-10-09T10:55:25.688Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Reservations

---

## Documentation Content

# RESERVATION UPSELL Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/reservation_upsell_param.htm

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
RESERVATION UPSELL Application Setting

Group.  RESERVATIONS

Type.  Function

Application.

PMS

Description. Activate Reservation Upsell functionality.

Internal Name. RESERVATION_UPSELL

Property Determination.

Activation / Inactivation Rules. 

<none>

Available Values.

Y (Yes)
N (No)

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

Reservations>Functions>Fixed Rates application function must be set to Y.

If one of the above application settings is set to N, the Reservation Upsell function will be hidden and reservation upsell functionality will be disabled for the property.

When an ORMS license code is active (OPO_<version number OPO_<version number>, OPK_<version number>, or OPH_<version number>) and the Reservations>Parameter>UPSELLS BASED ON ORMS DATA application parameter is set to Y, certain configuration features, such as occupancy level, room hierarchy and Rules, are not available because these features will be controlled by ORMS.

Affected Areas

Menus / Screens / Fields.

Reservation screen (Rate, Rate ellipsis, RTC, Fixed Rate)

Reservation screen >Available Upsells

Reservation screen >Upsell Activity Log

Configuration>Rate Management>Upsell

Configuration>Rate Management>Upsell> Hierarchy

Configuration>Rate Management>Upsell>Rules

Reports & Report Forms.

<none>

Permissions.

Reservations>Reservation Upsell

Rate Management Config> Reservation Upsell Configuration

Other Areas.

<none>
