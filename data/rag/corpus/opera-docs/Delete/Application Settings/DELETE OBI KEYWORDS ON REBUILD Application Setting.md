# DELETE OBI KEYWORDS ON REBUILD Application Setting

**Topic**: Delete
**Category**: Application Settings
**Source**: Delete\Application Settings\DELETE OBI KEYWORDS ON REBUILD Application Setting.md
**Generated**: 2025-10-09T10:55:18.061Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Delete

---

## Documentation Content

# DELETE OBI KEYWORDS ON REBUILD Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/obi_delete_obi_keyword_on_rebuild_param.htm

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
DELETE OBI KEYWORDS ON REBUILD Application Setting

Group.  OBI

Type. Parameter

Application.

OBI

OCIS

ORS

Description. Deletes the existing OBI Keywords when a dependent Cube is Rebuilt (a dependent cube is one that uses OBI keywords in order to identify the profiles to be included in the dimension). Cubes using profile keywords are the Company Cube, the Travel Agent Cube, the Guest Cube, the Stay Cube and the Allotment History Cube. Only the automatically created OBI keywords will be deleted which do not satisfy the criteria that has been set in the Distribute Profile screen, such as those that had been created based on rules, and for which the same rules no longer apply, i.e. minimum 10 stays in the last 12 months. Those keywords for which the rules do apply (old and new) remain. The Default is 'N' where profiles for which the rules no longer apply will not be removed from the dimension, yet new profiles will still be added.

Internal Name. OBI_DEL_KEYWORDS_ONREBUILD

Property Determination.

Activation / Inactivation Rules. 

<none>

Available Values.

Y=Yes

N=No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

OCIS>Profiles>Profile Distribution

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

<none>
