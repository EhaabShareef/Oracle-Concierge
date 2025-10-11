# ORS Profile Match & Merge

**Topic**: OPERA Reservation System
**Category**: General
**Source**: OPERA Reservation System\General\ORS Profile Match & Merge.md
**Generated**: 2025-10-09T10:55:22.931Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: OPERA Reservation System

---

## Documentation Content

# ORS Profile Match & Merge

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/ors_profile_match_and_merge.htm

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
ORS Profile Match & Merge

The Match & Merge functionality is designed to increase the data integrity of profiles within the database when profiles are sent from properties to ORS. As long as accurate data is entered in the property, and standardization of data entry is adhered to by all properties, the interface will produce the desired results. It is critical that all rules described in this document are followed.
Overview

This outlines the Match & Merge functionality related to receiving and sending profiles between ORS and an external system. In the sample below the systems include V6 PMS, V3 (property interface), OXI_HUB (central interface), and ORS. All profiles sent from the external system to ORS will be inserted directly into the database as New Profile, Update Existing Profile, and Stage with status of MATCHES_FOUND or INVALID.   

The first step of Match & Merge is the validation of data in the STAGE_PROFILES tables. All conversion code configuration is done in OXI_HUB. If a profile does not pass validation it will stage in the Suspended Profiles with a status of INVALID, where user intervention is needed. Once a profile has a status of VALID it will look at all OXI_PROFILE parameter values in OXI_HUB and at the Merge Rules in ORS to determine if the profile stages with a status of MATCHFOUND, or if it inserts into the ORS database.
The Components of ORS Match & Merge

The ORS Match & Merge consists of the following components for configuration:

OXI_PROFILE parameters in OXI_HUB
Interface Rules in OXI_HUB
Profile Regions in ORS
Merge Rules in ORS
The ORS Match & Merge consists of the following components for profile handling:

ORS Merge with the Suspended Profile section
Match Screen
Three-Panel Merge screen
See Also

Profile Flow
OXI_PROFILES Parameters
Interface Rules in OXI_HUB
Profile Regions in ORS
Merge Rules in ORS
ORSMERGE - Suspended Profiles in ORS
