# ORS Yield Interface Communication

**Topic**: OPERA Reservation System
**Category**: Data Exchange
**Source**: OPERA Reservation System\Data Exchange\ORS Yield Interface Communication.md
**Generated**: 2025-10-09T10:55:22.912Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: OPERA Reservation System

---

## Documentation Content

# ORS Yield Interface Communication

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/ors_yield.htm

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
ORS Yield Interface Communication

OPERA ORS includes the ability to handle yield management either using the centrally connected TLPe or receiving yield information from the connected PMS system interfaced to a locally installed TLP. In either configuration, OPERA ORS will check hurdles based on the connected yield system’s recommendation.

This communication using the OPERA Yield Interface with OPUS 2 TopLine PROFIT (TLP) or TopLine PROFIT enterprise (TLPe) will be available with these OPERA and Fidelio products:

ORS
OPERA PMS
Fidelio Version 6.20+ PMS
Note: This is not available for Fidelio Version 7 PMS.

For OWS, GDS and ADS systems:

The GDS (Global distribution System), ADS (Alternate Distribution System) and OWS (OPERA Web Suite), are only working with Yield information if they are seamlessly connected (checking for availability on-line from the ORS database) to ORS either direct or via a switch. ORS does not transfer any yield information to these systems.
