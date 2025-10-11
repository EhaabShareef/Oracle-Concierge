# External Forms Setup

**Topic**: External
**Category**: Setup
**Source**: External\Setup\External Forms Setup.md
**Generated**: 2025-10-09T10:55:19.282Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: External

---

## Documentation Content

# External Forms Setup

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/external_forms_setup_25234.htm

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
External Forms Setup

The External Forms feature allows you to add Oracle forms to a list of forms from which they can be manually selected and run (using the Miscellaneous > Forms menu option).  (These forms are referred to as "external forms".) This feature is available in PMS when the General > Run External Forms application function is set to Y. In ORS, this application function is set to Y and hidden (always available).

The forms that are run from this feature must reside in the OPERA Runtimes folder on the application server.

To configure the list of external forms that can be run with this feature select Configuration > Setup > Forms Setup. The Forms Configuration screen appears.
Search Criteria

Form Name. Enter the form name or the first part of the form name.

Search By Form Name/FMX Name. Select which format you are using in the Form Name field: the form name and/or the FMX file name. By default, the search is based on both kinds of names.

Module Group. Select the down arrow to choose the module group where you want to search. The default is All Groups. You must select a specific module group before configuring a new form (New button).

Application Check boxes. Select the check boxes for the applications to display external forms. Applications licensed at the property are listed.
Fields

FMX Name. Form file name.

Form Name. Form descriptive name.

Module Type. Module to which the form belongs.

Changed. Date when the external form configuration was last changed.

Created. Date when the external form was added.

Created By. The username of the OPERA user who added the form to the external forms.
Specifying a Form Module Group

Select the Group button to display the Module Groups screen. This screen shows the groupings into which the forms can be placed.
Search Criteria

Module Group. Enter the group name or the first part of the group name.
Fields

Module Group. Name of the module group

Description. Description of the group.

Default Type. Module group default type.
Adding and Editing Module Groups

To create a new module group, select the New button. To edit an existing module group, highlight your choice and select the Edit button. The Module Groups - New or Edit screen appears.

Module Group. Enter the module group name.

Description. Enter the module group description. This name will be available for searching for forms when you are running an external form from the Forms screen (Miscellaneous > Forms).

Type. Select the down arrow to choose the module group type.

Application. Select the check boxes for the applications in which this group will be available. Applications licensed at the property are listed.
Adding or Editing an External Form

To configure a new external form, select the New button from the Forms Configuration screen. To edit an existing form configuration, highlight your choice on the Forms Configuration screen and select the Edit button.  The Forms Configuration - New or Forms Configuration - Edit screen appears.

Note: When configuring a new form, you must select the Module Group with which the form will be associated before selecting the New button.

Form Name. Enter the form name. The Form Name and the FMX Name can be used to search for the form from the Forms screen (Miscellaneous > Forms).

FMX Name. Select the down arrow and choose the FMX (file) name for the external form. The LOV shows all fmx files that are stored in the OPERA Runtimes folder on the application server.

Move to Group. Available when editing an existing form configuration. Select the down arrow to choose a different Module Group for this form.

Application. The available applications shown are the applications selected for the Module Group with which this external form is associated. You can select or unselect applications depending on the applications in which you want this form to be available.

Protected. Select this check box if you want this form to be run only by users with Protected Forms permission.

See Also

Using External Forms
