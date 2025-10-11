# Reservations and Packages

**Topic**: Reservations
**Category**: General
**Source**: Reservations\General\Reservations and Packages.md
**Generated**: 2025-10-09T10:55:25.830Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Reservations

---

## Documentation Content

# Reservations and Packages

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/reservations_and_packages.htm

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
Reservations and Packages
Existing Functionality for Interfaces Using Products/Packages:

When a reservation is sent from the CRS, if the reservation carries a package it is attached to the reservation. If the PMS has any packages attached to the Rate Code, those were also attached to the reservation. Keep in mind the following for how packages are affected. Go to; OXI > Interface Configuration > Inteface Parameters > parameter group OXI_RESERVATIONS.

Packages that rely on conversion will need the Product conversion table active in OXI.
Packages are updated according to the OXI Reservation parameter PACKAGE_CRS_OVER.New Functionality Added for interfaces Using Products/Packages:

When a reservation is linked to a group, OXI will now also look into the Allotment Header information. If a package has been attached to the group, that package will be linked to the reservation. Keep in mind the following for how packages are affected. Go to; OXI > Interface Configuration > Interface Parameters > parameter group OXI_RESERVATIONS.

Packages that rely on conversion will need the Product conversion table active in OXI.
PACKAGE_CRS_OVER set to Y/N: If the parameter is Y, then the Packages will always be overwritten by CRS updates to the reservation. (Example: if the reservation has a package attached by the Hotel user but not by the CRS then the update message from the CRS will remove it and only keep the ones from the CRS, in the next update. If the parameter is N, then the Packages that were added from PMS side to existing CRS packages, will be kept in the next update sent from the CRS.)
