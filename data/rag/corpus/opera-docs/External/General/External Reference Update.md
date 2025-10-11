# External Reference Update

**Topic**: External
**Category**: General
**Source**: External\General\External Reference Update.md
**Generated**: 2025-10-09T10:55:19.274Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: External

---

## Documentation Content

# External Reference Update

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/external_reference_update_externalsysutil.htm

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
External Reference Update

An external system reference number can be associated with a reservation using the CRS No. field on the Reservation screen. The External Reference Update utility is used to maintain the external reference number of the reservation when changing external systems interfaced through OXI. This utility might be used, for example, when the PMS is switching from one central reservation system to another system provided by the same company (e.g., from UNIREZ to PEGASUS).

Select Utilities>External Reference Update to access the External Reference Update screen.

Note: The user must be granted the Reservations>External Reference Update permission to have access to this functionality.

Provide the following information:

External Systems

From. Select the down arrow to choose the external system that you are changing from. External systems having an OXI interface license are listed in the LOV.

To. Select the down arrow to choose the external system you are changing to. External systems having an OXI interface license are listed in the LOV.

External Reference Count

Select the Search button to see the total number of records to be copied from the "From" external system. Then select the Process button to begin copying the records to the "To" external system. The To Total number shows the number of records copied and should match the From Total number.
