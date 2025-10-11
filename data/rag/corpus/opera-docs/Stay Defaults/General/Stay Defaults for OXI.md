# Stay Defaults for OXI

**Topic**: Stay Defaults
**Category**: General
**Source**: Stay Defaults\General\Stay Defaults for OXI.md
**Generated**: 2025-10-09T10:55:27.626Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Stay Defaults

---

## Documentation Content

# Stay Defaults for OXI

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/defaults_stay_for_oxi.htm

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
Stay Defaults for OXI

This default page is the stay default page. The external system values have to be inserted in a free-format style, but need to be valid for the external system to accept the record. Be aware of case sensitivity. This default is only available when the FM-GDW type interface is configured.

Note: For FM-GDW for Pegasus, the OPERA->External value column will need to be populated with values.

Example:  Setup for the stay default page.

There are only two required fields for FM-GDW interface to utilize for defaults.  These values are Pegasus CRS values and case sensitive, they must be capitalized.

Book Channel. Stay files must have a central system value that will identify where the data was generated from. Some bookings that are created in Pegasus do not necessarily have the Channel populated when sent. So, when the Stay record is created, the default is taken from the Stay default tab as Pegasus requires this.

Ext. System Rate Level. Stay file must have central system value that will identify where the data was generated from. Some bookings that are created in Pegasus do not necessarily have the (RVL) segment populated when sent. So, when the Stay record is created, the default is taken from the Stay default tab as Pegasus requires this.
