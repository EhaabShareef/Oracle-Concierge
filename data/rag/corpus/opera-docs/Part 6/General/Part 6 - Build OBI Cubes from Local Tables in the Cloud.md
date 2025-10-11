# Part 6 - Build OBI Cubes from Local Tables in the Cloud

**Topic**: Part 6
**Category**: General
**Source**: Part 6\General\Part 6 - Build OBI Cubes from Local Tables in the Cloud.md
**Generated**: 2025-10-09T10:55:23.786Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Part 6

---

## Documentation Content

# Part 6 - Build OBI Cubes from Local Tables in the Cloud

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/obi_part_6_build_obi_cubes_from_local_tables.htm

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
Part 6 - Build OBI Cubes from Local Tables in the Cloud

In the final part of the process, you will set an application parameter and rebuild all the OBI cubes from local tables in the Cloud. By parameterizing this functionality, you can build your OBI cubes in the Cloud from local data, which completely isolates OBI data from OPERA data. This makes it faster and more convenient to build OBI data cubes.

Complete the following steps:

Set the OBI>Parameters>USE OBI LOCAL TABLES FOR CUBES to Y. This will allow OBI to read data from the local OBI tables when building cubes.
Schedule the Daily Cube Build (see OBI Cube Maintenance) from the OBI Cube Scheduler Procedures.
Note: After the cubes are built, you will create the OBI users (see Edit Users) and configure the OBI User Access.
