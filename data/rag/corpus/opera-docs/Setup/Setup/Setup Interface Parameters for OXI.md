# Setup Interface Parameters for OXI

**Topic**: Setup
**Category**: Setup
**Source**: Setup\Setup\Setup Interface Parameters for OXI.md
**Generated**: 2025-10-09T10:55:27.239Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Setup

---

## Documentation Content

# Setup Interface Parameters for OXI

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/setup_interface_parameters_oxi.htm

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
Setup Interface Parameters for OXI

To set the basic functionality parameters for your interface, go to Interface Configuration>Parameters.
Parameter Groups are:

OXI_BLOCKS - Block parameters apply if your interface transmits blocks.

OXI_BLOCK Parameters

OXI_DATAMART - Statistic reports parameter if connected to ORS/OCIS external system for populating OCIS datamart tables.

OXI_DATAMART Parameters

OXI_GENERIC - Generic parameters apply to all interfaces.

OXI_GENERIC Parameters

OXI_INVENTORY - In case your interface does not transmit full reservations and blocks both ways, inventory may be out of sync in either system and needs to be adjusted with the help of an inventory snapshot

OXI_INVENTORY Parameters

OXI_MESSAGES - Generic parameters that apply to size of XML messages being sent. Defaulted values already provided for the interface.

OXI_MESSAGES Parameters for OXI

OXI_PROFILES - Profile parameters apply to profiles transmission and determine how the ORS Match & Merge will handle profile management.

OXI_PROFILES Parameters

OXI_RATES - Rate parameters apply if your interface transmits rates.

OXI_RATES Parameters

OXI_RESERVATIONS - Reservation parameters apply if your interface transmits reservations.

OXI_RESERVATIONS Parameters
Parameter Groups Customized are:

OXI_AIB - Automatic Reconciliation parameters if your interface is balancing Reservations and Blocks through OXI.

OXI_AIB Parameters

Setup Interface Parameters for Gaming

To set the basic functionality parameters for your interface, refer to the OEDS help file.
