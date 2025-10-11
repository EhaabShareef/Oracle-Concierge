# Activity Time Zone Conversion Utility

**Topic**: Activity
**Category**: General
**Source**: Activity\General\Activity Time Zone Conversion Utility.md
**Generated**: 2025-10-09T10:55:13.728Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Activity

---

## Documentation Content

# Activity Time Zone Conversion Utility

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/activity_time_zone_conversion_utility.htm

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
Activity Time Zone Conversion Utility

Select Utilities > Data > Activity Time Zone Conversion to access the Activity Time Zone Conversion utility. You must have Utilities>Activity Time Zone Conversion permission to access this feature.

This feature is available in Sales and Catering when the Activity > Use Time Zones for Activities application parameter is set to Y.  See Activity Time Zones for details on the Use Time Zones for Activities feature.

Once you have configured time zones for users (Edit User screen) and for the property (Property Details screen) you can use this utility  to convert existing activities so that the dates and times associated with the activities reflect the appropriate user or property time zones.

If you need to revert the changes made by this utility, use the following PL SQL statement:

DECLARE

           v_msg VARCHAR2(32000);

         BEGIN

           IF sc_utilities.convert_activities_to_db_tz(v_msg, TRUE) THEN NULL; END IF;

           dbms_output.put_line(v_msg);

         END;
