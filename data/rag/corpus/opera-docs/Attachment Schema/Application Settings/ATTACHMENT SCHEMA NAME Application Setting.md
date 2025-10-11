# ATTACHMENT SCHEMA NAME Application Setting

**Topic**: Attachment Schema
**Category**: Application Settings
**Source**: Attachment Schema\Application Settings\ATTACHMENT SCHEMA NAME Application Setting.md
**Generated**: 2025-10-09T10:55:14.393Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Attachment Schema

---

## Documentation Content

# ATTACHMENT SCHEMA NAME Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/attachment_schema_name_param.htm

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
ATTACHMENT SCHEMA NAME Application Setting

Group.  GENERAL

Type.  Setting

Application.  PMS

                     S&C

Description. BLOB Attachment schema name.

Internal Name. ATTACHMENT_SCHEMA_NAME

Property Determination. Created by the OPERA_SMT (OPERA Schema Management Tool) and if a property chooses BLOB, then the attachments are stored as BLOB and would require a BLOB schema to save the attachments into the database and the schema is specified by this application setting. The application setting value gets updated when the OPERA_SMT tool creates the BLOB schema.

Activation / Inactivation Rules. 

When ATTACHMENT STORAGE is changed to BLOB, verify the existence of the ATTACHMENT SCHEMA NAME and the BLOB ATTACHMENT table.

 

Available Values.

Variable. (e.g., V45_blob1)

 

Add On Licenses/Country Specifics.

<none>

 

Other Application Settings.

Available when the General > File Attachment application function is set to Y.

Affected Areas

Menus / Screens / Fields.

Utilities > Property Config > Change Attachment Storage

Attachment Move

User Activity Log

Reports & Report Forms.

<none>

 

Permissions.

<none>

 

Other Areas.

<none>
