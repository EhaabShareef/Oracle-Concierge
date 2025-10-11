# Grid Definition

**Topic**: Grid
**Category**: General
**Source**: Grid\General\Grid Definition.md
**Generated**: 2025-10-09T10:55:20.099Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Grid

---

## Documentation Content

# Grid Definition

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/search_grids.htm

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
Grid Definition

Certain search screens (e.g., the Profile, Accounts, Contacts, Activities, Potential, Business Block, and Events search screens and the Profile History screen) use grids to display the results from the filter or search criteria you entered. On any of these search screens, right-click in the appropriate column header area of the search grid to view options for customizing the search results grid.

Note: To increase or decrease the width of a selected column in the Search result grid, select and drag the right border of the column header to the desired width. Or, on the right-click Order by menu, select the Column option and select Increase Width or Decrease Width. .

The changes only remain in place in the Search grid when the Search screen is open. If you want permanent changes to the Search grid column adjustment:
- Select Save Grid in the right-click Order by menu.
- Or, select Modify Grid. The Grid Definition screen appears where you can set the desired width in the Preview Grid and select Save.

Select Modify Grid. The Grid Definition screen appears where you can make modifications.

Note: If Modify Grid is not available, select the Save Grid option and close the screen. When you re-access the screen, the Modify Grid option will be available.

Search Criteria

Note: The search criteria available to you depends on the search screen from which the Grid Definition screen was accessed.

Search Grid Definition For: Choose an option button to specify the scope of the grid definitions you want to configure.

User. Customize for the current user. The currently logged on user is shown to the right. This is the default. The grid definition changes will only affect the logged in user.
Group. Customize for a user group. When this option is selected a field appears to the right. Select the down arrow to choose the user group to customize the grid. The grid changes will affect all users in the selected user group.  If a user has created their own grid definition, that will override a definition customized for the group.
Property. Available if the OPP_MHOP Multi-property add-on application license is active. When this option is selected a field appears to the right. Select the down arrow to choose the property to customize the grid. The grid changes will affect all users in the selected property.  If a user has created their own grid definition, that will override a definition customized for the property.
Default Color. A color definition, if condition colors may be attached to this search grid. Select the ellipsis button to go to the Grid Color Maintenance screen. See Color Maintenance for details.
Grid

Note: The fields available to you depend on the search screen from which the Grid Definition screen was accessed.

Position. Order in which this field will appear on the search grid. You can directly edit this field.

Column Name. Name of the field in the database. View only.

Column Title. Name of the column when viewed in the search grid. You can directly edit this field.

Data Type. Data  type for this field: CHAR = Character, INT = Integer, DATE = Date. View only.

Width. Width of this field in characters. You can directly edit this field.

Editable. An X in this column indicates that the field is editable in the grid. You can select this option by directly clicking in this field. When accessing this screen via the Account Search, Contact Search, Activity Search, Potential Search or Business Block Search screens, the Editable column is not accessible and will not display.

Visible. An X in this column indicates that the field is visible in the grid. You can select this option by directly clicking in this field.
Grid Preview Section

This is a preview of how the grid actually displays using the column criteria defined on this screen. Changes are displayed once the Save button is selected.
Editing Column Definitions

To modify field definitions, highlight your choice on the Grid Definition screen and select the Edit button. The Grid Column Definition screen appears. (Certain fields can be directly edited from the Grid Definition screen.)

Note: Some options might not be available depending on the specific search screen for which you are configuring columns. Unavailable options are grayed.

Position. Enter a number to indicate the order in which this field will appear on the search grid.

Column Name. The name of the field in the database. View only.

Column Title. Enter the name of the column when viewed in the search grid.

Data Type. The datatype for this field: CHAR = Character, INT = Integer, DATE = Date. View only.

Editable. Select this check box to make the field editable in the grid.

Visible. Select this check box to make the field visible in the grid.

See Also

Grid Color Maintenance
