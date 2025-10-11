# Generic Business Rules for OPERA PMS to CRS

**Topic**: Generic Business
**Category**: General
**Source**: Generic Business\General\Generic Business Rules for OPERA PMS to CRS.md
**Generated**: 2025-10-09T10:55:19.990Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Generic Business

---

## Documentation Content

# Generic Business Rules for OPERA PMS to CRS

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/gen_bus_rules_for_opera_pms_to_crs.htm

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
Generic Business Rules for OPERA PMS to CRS

Profile Updates in Multi-property scenario:

If more than one PMS property utilizes a profile the last property to update the profile will send a message response to the external CRS system. Previous functionality was that each property that had used this profile would send an update to the external CRS system. This business rules eliminates the flooding of the receiving interface and staged profiles in external CRS system.
