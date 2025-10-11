# ATTACHMENT DIRECTORY NAME Application Setting

**Topic**: Attachment Directory
**Category**: Application Settings
**Source**: Attachment Directory\Application Settings\ATTACHMENT DIRECTORY NAME Application Setting.md
**Generated**: 2025-10-09T10:55:14.383Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Attachment Directory

---

## Documentation Content

# ATTACHMENT DIRECTORY NAME Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/attachment_directory_name_param.htm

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
ATTACHMENT DIRECTORY NAME Application Setting

Group.  General

Type.  Setting

Application.  PMS

                     S&C

                     ORS

Description. Attachment directory name where attachments are stored. Select a setting from the list of values to configure this setting. The value of this setting will determine the types of attachments stored in each directory.

Internal Name. ATTACHMENT_DIRECTORY_NAME

Property Determination. If the property were to choose BFILE, then the attachments are stored as BFILE and would require an ORACLE directory to store the physical file and this is specified by this application setting.

Activation / Inactivation Rules. 

<none>

 

Available Values.

This list of values contains all of the available attachment directories for the property. This includes any additional directories needed by ORACLE. The Directory set in this Application setting is property specific.

Note: They might not all be the same as the following list.

ATTACHMENTS

BACKGROUND_DUMP

CORE_DUMP

EMAIL_ATTACHMENTS

EXPORTS

NT_KERNEL

NT_RESOURCEWATCH

TIMEZDIF_DIR

TRACE_DUMP

USER_DUMP_DEST

 

Add On Licenses/Country Specifics.

<none>

 

Other Application Settings.

Available when the General>File Attachment application function is set to Y.

Affected Areas

Menus / Screens / Fields.

Utilities>Property Config>Change Attachment Storage

Attachment Move

User Activity Log

Reports & Report Forms.

<none>

 

Permissions.

<none>

 

Other Areas.

<none>
