# OXI Resync for OPMS

**Topic**: OPERA Xchange Interface
**Category**: General
**Source**: OPERA Xchange Interface\General\OXI Resync for OPMS.md
**Generated**: 2025-10-09T10:55:23.186Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: OPERA Xchange Interface

---

## Documentation Content

# OXI Resync for OPMS

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/oxi_resync_for_opms.htm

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
OXI Resync for OPMS

This feature allows for the synchronization of one record to OXI interfaces without having to exit PMS and then access OXI. These modules are Reservation Options, Business Block Reservations, Profile Options, Package Codes Configuration, and the Rate Header tab screens.

Note: The Resync button is visible when the application setting Profiles > Resync Profile Types specifies the type of profiles that can be resynced. See RESYNC PROFILE TYPES for further details.
Resync a Single Record to OXI

Select the Resync button to display the Interface IDs screen.

Note: This screen will by default only show active OXI Interfaces for the current property where the associated Business Event is subscribed for the current module where the Resync button was selected.

Reservations: Business Event - RESERVATION > UPDATE RESERVATION

Allotment: Business Event - BLOCK > UPDATE BLOCK HEADER

Rate: Business: Business Event - RATE > UPDATE RATE HEADER

Profile: Business Event - PROFILE > UPDATE PROFILE

Package: Business Event - RATE > UPDATE PRODUCT

Select the appropriate OXI Interface (or multiple interfaces if you so choose), mark each with an X in the X column, then select the OK button. Once the record has been synchronized with the OXI Interface, the following message will display: 'Message sent to ORS interface(s).'
Fields

Interface ID. Displays the name of the OXI Interface active for the current property.

X. An X in this field denotes that the interface displayed has been selected for resynchronization.

See Also

Business Block Reservations
Reservation Options
Rate Header Tab
Profile Options
Package Codes
