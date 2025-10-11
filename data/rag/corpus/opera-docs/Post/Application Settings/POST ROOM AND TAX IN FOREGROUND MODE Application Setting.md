# POST ROOM AND TAX IN FOREGROUND MODE Application Setting

**Topic**: Post
**Category**: Application Settings
**Source**: Post\Application Settings\POST ROOM AND TAX IN FOREGROUND MODE Application Setting.md
**Generated**: 2025-10-09T10:55:24.021Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Post

---

## Documentation Content

# POST ROOM AND TAX IN FOREGROUND MODE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/post_room_and_tax_in_foreground_mode_param.htm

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
POST ROOM AND TAX IN FOREGROUND MODE Application Setting

Group.  END OF DAY

Type.  Parameter

Application.  PMS

Description.  Parameter allows the user to run the Posting Room and Tax step in the foreground during the End of Day process.

Internal Name. POST_ROOM_AND_TAX_IN_FOREGROUND_MODE

Property Determination. This parameter allows a property to post room and tax in the foreground during the End of Day process (when set to Y), or to post room and tax in the background during the End of Day process (when set to N, the default). When foreground room and tax posting is selected, the posting process is controlled by the local PC rather than using a session running on the database server (called a "background process"). Background processing is usually employed. However, for performance reasons, using foreground posting might be useful in very large multi property environments where End of Day processing is being run simultaneously by multiple properties which might be attempting to post room and tax at the same time.

Note: When posting room and tax in foreground mode, should the local OPERA session be killed, posting of room and tax will be halted. When posting room and tax in background mode, the process is independent of the local OPERA session.

Activation / Inactivation Rules. 

<none>

Available Values.

Y (Yes)

N (No)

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

Other Areas.

<none>
