# LOV Maintenance

**Topic**: Lov
**Category**: Operations
**Source**: Lov\Operations\LOV Maintenance.md
**Generated**: 2025-10-09T10:55:21.421Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Lov

---

## Documentation Content

# LOV Maintenance

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/lovmaintenance_mntlov_1.htm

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
LOV Maintenance

To access the LOV Maintenance screen, select the LOV Setup button from the Data Definition screen. (System Configuration>Setup>Data Definition).  Use this screen to attach a previously defined LOV group and its list of values to a UDFC field. OPERA then automatically creates the SQL statement that will call the configured LOV. When this field is added with Screen Painter, the LOV is already attached to the UDFC field. (See Screen Painter Overview.)

Provide the following information and select the OK button.

Table Name. Database table or view name where LOV data is located. This information is view only.

Column Name. Database column (field name) to which the LOV applies. This information is view only.

UDF Name. Select the down arrow to choose the UDF name from the list of available UDFs. (See List of Values Group Maintenance.)

LOV Query. The SQL query used to populate this LOV. OPERA automatically creates the SQL statement that will call the configured LOV.

See Also

Data Definition
