# Profile Auto Merge Match Points

**Topic**: Profiles
**Category**: General
**Source**: Profiles\General\Profile Auto Merge Match Points.md
**Generated**: 2025-10-09T10:55:24.436Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Profiles

---

## Documentation Content

# Profile Auto Merge Match Points

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/profile_auto_merge_match_points_configuration.htm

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
Profile Auto Merge Match Points

Accessed from the Options button from the Configuration>Profiles>Profile Auto Merge Setup>Rules>Details button>Match Points button, this is where the weighing points are defined for further Profile Matching after the Internal Match is successful.

You have to consider the best possible approach for distributing weighing points to the merge rules, as these may differ by profile type, geographical location of the property/chain, data accuracy sent by external system, etc. All merge rules selected must add up to, or be above the threshold set. This means if the threshold is set to 1000 points, weighing points must be distributed to merge rules of columns or column combinations to add up to at least 1000 points in total. Otherwise no successful profile match will be made.

Note: As Address1 is a Primary Element of the Address collection and includes State, City, Country, and Zip, if Address1 does not exist on a Profile, then none of these other elements will be considered in the match point calculation.
Profile Auto Merge Match Points Screen
Configuration Fields

Rule Code. The Rule Code for which merge rules and weighing points are configured.

Profile Type. The Profile Type for which merge rules and weighing points are configured.

Key Values. Thresholds are the initial merge rules that need to be set first when a new interface is being configured. The LOWER_THRESHOLD indicates the lowest merge level that a profile needs to achieve to be considered for a match. The UPPER_THRESHOLD indicates the hurdle a profile needs to take in order to match with an existing profile. If a profile acquires points between the lower and upper threshold it will be staged and user intervention is required to achieve a final match. LOWER_THRESHOLD should be set 5% to 10% below the UPPER THRESHOLD.

The MATCH merge rules need to be set manually by you, and can consist of either one data field or a combination of data fields that need to be met to obtain your defined weighing points.
Type. For the lower, upper, and multiple thresholds the type would be THRESHOLD. Once the thresholds are set, all other types will become MATCH as they apply to the merge rules.

Points. Weighing points for the upper threshold will be the minimum points a profile has to achieve in order to be merged. Weighing points for the lower threshold will be the maximum points a profile has to achieve for the profile to insert new into the database.  Weighing points for the matches are defined by you, and would be set according to the data field/combination of data fields that you select. This can be set as percentage or as points alike.

Apply Rule. The activation flag for the merge rule. This must be checked for the merge rule to be applied. A merge rule can also be created and then temporarily be deactivated by blanking out this flag.

Maintainable. Merge rules that are flagged as maintainable can be updated and/or deleted at a later date to include more conditions for a profile to be matched against.

Show Me

 Profile Automerge Setup
