# Membership Property Groups

**Topic**: Membership
**Category**: General
**Source**: Membership\General\Membership Property Groups.md
**Generated**: 2025-10-09T10:55:21.814Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Membership

---

## Documentation Content

# Membership Property Groups

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/membership_property_groups_config.htm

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
Membership Property Groups

Memberships Property Groups

Membership property groups are "sets" of property codes that are treated as a unit. This is convenient when points calculations are based on the property which originated the business or when back to back stays are flagged for Membership Transaction Exceptions.  (Property codes are assigned when properties are configured (Configuration> Property>Property Details).

To configure membership property groups, select Configuration>Profiles>Memberships>Property Groups. The Memberships Property Groups screen appears.

The Membership Property Groups screen shows the membership property groups that have been configured.

The Membership Property Groups screen provides the following information.

Group. The membership property group code.

Description. A short description of the membership property group.

Properties. The property codes that are included in the membership property group.

BTB. Indicates if back to back stays will be flagged for this group of properties if Membership Transaction Exceptions is activated. Y=Yes and N=No. The property group is selected for being flagged for back to back stays on the Membership Property Groups - New or Edit screen.

Seq. A sequence number that determines the position of this membership property code in lists of values.

To delete membership property group, highlight your choice and select the Delete button.
Creating and Editing Membership Property Groups

To create a new membership property group, select the New button. To edit an existing membership property group, highlight your choice on the Membership Property Groups screen and select the Edit button. The Membership Property Groups- New or the Membership Property Groups - Edit screen appears. Provide the following information and select OK.

Group. The membership property group code. Each code must be unique.

Description. A short description of the membership property group. This description displays when searching for codes in the Membership Property Groups list of values.

Display Sequence. The display sequence number for this membership property group in LOVs. If no sequence number is assigned, the group will display in alphabetical order following any groups that have a display sequence number assigned.

Back to Back. Select this check box to indicate if the property groups will be flagged for back to back stays if Membership Transaction Exceptions is activated.

Properties. Select the down arrow to display the Property multi-select LOV. Choose the property codes you want to include in this membership property group.

See Also

About Memberships
Memberships Points Calculation Rules
Membership Transaction Exceptions
