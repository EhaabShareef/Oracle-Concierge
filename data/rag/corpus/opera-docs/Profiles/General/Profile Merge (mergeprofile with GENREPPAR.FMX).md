# Profile Merge (mergeprofile with GENREPPAR.FMX)

**Topic**: Profiles
**Category**: General
**Source**: Profiles\General\Profile Merge (mergeprofile with GENREPPAR.FMX).md
**Generated**: 2025-10-09T10:55:24.476Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Profiles

---

## Documentation Content

# Profile Merge (mergeprofile with GENREPPAR.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/mergeprofile_help.htm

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
Profile Merge (mergeprofile with GENREPPAR.FMX)

This report identifies, per property, profiles having subscriptions to the same property that were merged in ORS. Users can see if profiles were merged manually by an application user or merged automatically during Profile Auto Merge by the background processor (Setup > System Configuration > Setup > Background Processor Setup). The merge of two ORS profiles can be performed manually by a user through Profile > Options > Merge or in the Match & Merge screen.

Users can filter the report to see application users who manually performed the merge (by selecting specific users) or see which merges were done automatically by the system (by selecting the OPERA SYSTEM) from the Application User LOV.

Since ORS does not delete profiles in PMS when they are merged in ORS (it only inactivates the subscription), this report helps PMS users identify the name subscriptions that were merged and made inactive. Users can then clean up the inactive name subscriptions in PMS.
Selection Criteria

Property. Select the property on the name subscription table of the profiles being merged.

Application User. Select the application user who performed the manual profile merge. The name of the user will appear on the report. Or, select OPERA SYSTEM if you want to see what profiles were merged during Profile Auto Merge by the background processor.

From/To Date. Enter the date range for when the merge was performed.
