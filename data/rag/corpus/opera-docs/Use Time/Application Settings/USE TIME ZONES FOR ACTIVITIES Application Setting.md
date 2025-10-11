# USE TIME ZONES FOR ACTIVITIES Application Setting

**Topic**: Use Time
**Category**: Application Settings
**Source**: Use Time\Application Settings\USE TIME ZONES FOR ACTIVITIES Application Setting.md
**Generated**: 2025-10-09T10:55:28.626Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Use Time

---

## Documentation Content

# USE TIME ZONES FOR ACTIVITIES Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/use_time_zones_for_activities_param.htm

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
USE TIME ZONES FOR ACTIVITIES Application Setting

Group.  Activity

Type.  Parameter

Application.

S&C
ORS/SFA

(Global)

Description. Create and display activities in time zone of user or property.

Internal Name. USE_TIME_ZONES_FOR_ACTIVITIES

Property Determination.  When changing this parameter from N to Y, a warning message appears: "The Activity Time Zone Conversion Utility must be run after this parameter has been activated and time zones have been assigned to users and properties. Note: This parameter cannot be changed back to N after it has been activated. Do you want to continue?"  Select Yes to continue with activation of time zones for activities. Select No if you decide not to activate time zones for activities. See Activity Time Zones for additional details.

Activation / Inactivation Rules. 

WARNING: Once this parameter is activated, it cannot be deactivated.

Available Values.

Yes (Y)

No (N)

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

WARNING: Once this parameter is activated, the General>Database Time Zone Region application setting cannot be changed.

Affected Areas

Menus / Screens / Fields.

Edit User (EMPLOYEE)

Activity Search (ACT_FIND)

Activity (ACT_MAIN)

Scheduler (SCHEDULER)

Scheduler Detail (SCHED_DETAIL)

Sales Manager Dashboard (SREP_DASH)

Utilities> Data>Activity Time Zone Conversion

Reports & Report Forms.

Detailed Profiles Report (REP_DETLPROF)

Activity Listing Report (REP_ACTIVITY)

Activity Summary Matrix Report (REP_SREP_ACT_SUMMARY)

(Call Log with Activities) REP_CALLREPACT

(Summary of Activities) REP_ACT_SUMMARY

Sample Group Rooming List (SAMPLE_GRMRES_SALES_STD)

(Sales Manager Production Goals) REP_SMGR_PRODGOALS

Permissions.

Utilities>Activity Time Zone Conversion  permission is required to use the Data>Activity Time Zone Conversion utility.

Notes.
