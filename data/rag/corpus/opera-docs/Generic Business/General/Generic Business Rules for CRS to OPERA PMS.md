# Generic Business Rules for CRS to OPERA PMS

**Topic**: Generic Business
**Category**: General
**Source**: Generic Business\General\Generic Business Rules for CRS to OPERA PMS.md
**Generated**: 2025-10-09T10:55:19.986Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Generic Business

---

## Documentation Content

# Generic Business Rules for CRS to OPERA PMS

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/gen_bus_rules_for_crs_to_opera_pms.htm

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
Generic Business Rules for CRS to OPERA PMS

External Reference Responses

When a booking or group is created in OPERA PMS and sent to the external system, the system normally sends a response carrying the External Confirmation number or Group booking ID. When the initial download response cannot update due to a user locking the record, the OXI interface will attempt a Retry. The retry will be based on OXI parameters. These can be set manually and are located under Interface Configuration>Interface Parameters>OXI_GENERIC group>Parameters RETRY_COUNT and RETRY_INTERVAL. These parameters are intended to allow OXI to perform updates without manual intervention. If a user locks the record indefinitely, resulting in the parameters having used all values then the message will fail and must be processed manually from the Message Status screen.

Allotment Handling

Unique allotment ID to be used for matching between systems ORS to OPERA PMS:
XML Schema Version in OXI_HUB is ALLOTMENT = V5
XML Schema Version in OXI_HUB is RESULT = V4
(Available v4.0.04.01+) Only
