# SESSION TIME OUT Application Setting

**Topic**: Session Time
**Category**: Application Settings
**Source**: Session Time\Application Settings\SESSION TIME OUT Application Setting.md
**Generated**: 2025-10-09T10:55:27.190Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Session Time

---

## Documentation Content

# SESSION TIME OUT Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/session_time_out_param.htm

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
SESSION TIME OUT Application Setting

Group.  GENERAL

Type.  Setting

 Application.

PMS

S&C

OVOS

ORS
(Global)

Description. This setting determines how many minutes a session can remain inactive before it is disconnected from the database. A null value (blank) means the session will not be disconnected regardless of the period of inactivity. This applies to OPERA applications as well as Configuration and Utilities modules.

Property Determination. Once a value is defined in this application setting, any OPERA user who has not initiated session activity for more than the parameter value minutes will be automatically logged out of their OPERA session. The user would then be required to log back into the OPERA application. A period of "inactivity" is defined as the interval during which the database is not affected in some way by the user (e.g., by select, update, delete, insert actions). Simply tabbing from field to field on a form does not constitute "activity".

Note: This time out will not be executed with pinpoint accuracy. This is because the cleanup job which is required to complete the time out is scheduled to run at a specific interval. Therefore, the time out execution could actually be delayed beyond the time specified by this setting. In addition, if broadcast messages are sent, this can also delay the execution of the time out for the session.

Activation / Inactivation Rules. 

<none>

Available Values.

Number (in minutes).

Must be a minimum of 5 minutes.

Blank means there will be no impact for this setting.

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
