# Creating and Editing Point Calculation Rule Groups

**Topic**: Editing
**Category**: General
**Source**: Editing\General\Creating and Editing Point Calculation Rule Groups.md
**Generated**: 2025-10-09T10:55:18.576Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Editing

---

## Documentation Content

# Creating and Editing Point Calculation Rule Groups

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/creating_and_editing_point_calculation_rule_groups.htm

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
Creating and Editing Point Calculation Rule Groups

Note: When creating Rule Groups, one Point Calculation Rule can belong to many different Point Calculation Rule Groups. But Rule Groups can only be configured per Membership Type and Point Calculation Rules of different Membership Types cannot be grouped together.

By grouping Point Calculation Rules, a property can offer a group-wide promotion together with hotel-specific promotions during the same time period and these rules can then be set under separate groups. This way the system will only credit the points based on 1 of the rules within each group which then credits the most award points to the member. But only 1 Group at a time will qualify for the reward points and if more than 1 does qualify, then the group that will reward the most points, will be the group that will be used. In case two or more rule groups score the same amount of points the sequence will determine which of the Rule Groups will be credited.

Rule Group. Enter the name of the Rule Group. Once the Rule Group has been created, this field will be updated to read-only and it cannot be modified.

Sequence. Enter the sequence value for the Rule Group to display in a list. This value will be important in case two or more rule groups score the same amount of points as in this case the sequence will determine which of the Rule Groups will be credited. Example: RG1 and RG2 score the same amount of points, but since RG1 has the sequence 1 and RG2 the sequence 2, RG1 will be credited and RG2 will be rejected.

Description. Enter a description for the Rule Group.

Rules. Select the down arrow to select/de-select the Rule Codes to be included/not included in the Rule Group. Point Rules that have been configured for the same membership type that the Rule Group is being created for will be displayed on the Point Calculation Rules screen.

Rule Code. Enter the specific Rule Code to search for to select/de-select for the Rule Group.

Description. Enter the partial or full description for the Rule Code to search for.

Selected. Select this option button to search for only the Rule Codes that are already selected and included in the Rule Group.

Non Selected. Select this option button to search for only the Rule Codes that are not already selected and included in the Rule Group.

Both. Select this option button to search for both the Rule Codes that are selected and not already selected to be included in the Rule Group.

Inactive. Select the check box to inactivate the Point Calculation Rule Group.

See Also

Membership Point Calculation Rules
