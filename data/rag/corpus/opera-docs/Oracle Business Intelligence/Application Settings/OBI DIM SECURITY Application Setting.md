# OBI DIM SECURITY Application Setting

**Topic**: Oracle Business Intelligence
**Category**: Application Settings
**Source**: Oracle Business Intelligence\Application Settings\OBI DIM SECURITY Application Setting.md
**Generated**: 2025-10-09T10:55:23.285Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Oracle Business Intelligence

---

## Documentation Content

# OBI DIM SECURITY Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/obi_dim_security_param.htm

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
OBI DIM SECURITY Application Setting

Group.  OBI

Type.  Parameters

Application.

ORS

Description. Enable dimension security for all cubes in OBI. After changing this value, rebuild all the cubes.

Note: When set to Y, users will need to rebuild all OBI cubes. The drop cube with full rebuild should be used when rebuilding the cubes. After a cube is rebuilt, the dimensions will only be linked to the property that owns them.

Internal Name. OBI_DIM_SECURITY

Property Determination. When this parameter is set to Y, each dimension of a cube will be property specific. Using the Market dimension as an example, users in Property A will only be able to see the market codes specific to Property A, and users in Property B will only be able to see the market codes for Property B, etc.

Activation / Inactivation Rules. 

<none>

Available Values.

Y - Yes

N - No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

<none>

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

<none>
