# Track It Actions Setup

**Topic**: Track It
**Category**: Setup
**Source**: Track It\Setup\Track It Actions Setup.md
**Generated**: 2025-10-09T10:55:28.079Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Track It

---

## Documentation Content

# Track It Actions Setup

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/trackit_actions_setup.htm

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
Track It Actions Setup

The Track It function is available when the General>Track It application function is set to Y.

Select Configuration>Setup>Track It>Actions to set up the actions that can be associated with Track It ticket records.

Track It actions identify what response is expected from staff or other parties relative to a Track It ticket. For Parcel or Baggage tickets, actions might be Store, Deliver to Room, Deliver to Conference, etc. For Lost types, actions might be Hold for Guest or Deliver to Room. For Valet tickets, actions might include Park, Retrieve, Refuel, Wash, etc. Actions are associated with a status that indicates whether some response is pending or expected of staff (an Open status), or whether no action is required or the ticket is resolved (a Closed status). Action statuses are used by OPERA to filter tickets  for display and query purposes.

You can configure an unlimited number of actions for each Track It group (i.e., Parcel, Baggage, Lost and Valet).
Search Criteria

Property. Available when the OPP_MHOT Multi-property add-on license is active. Select the down arrow to choose the property where you want to search for actions.

Show Inactive. Select this check box to display actions that have been flagged as inactive.
Fields

X. Mark an X in this field to select an action when copying, moving, or deleting actions. Use the All and None buttons to select or un-select all records.

Code. Unique code that identifies the action.

Description. Description of the action.

Status. Action status. Open actions are those that require active monitoring or for which some response is pending. Closed actions are completed or resolved.

Parcel/Baggage/Lost/Valet. An X in these columns indicates the Track It groups to which the action belongs.

Seq. Sequence number that determines the position of the action in lists. Edit the action or use the Move Up and Move Down buttons to change the sequence number of the action.
Adding and Editing Track It Actions

To create a new action, select the New button. To edit an existing action, highlight your choice and select the Edit button. The Track It Actions Setup - New or Track It Actions Setup - Edit screen appears.

Code. Unique code that identifies the action.

Description. Description of the action.

Sequence. Sequence number that determines the position of the action in lists. You can also use the Move Up and Move Down buttons on the Track It Actions Setup screen to change the sequence number of the action. If no sequence number is assigned to an action, it is displayed in alphabetical order following those actions that have a sequence number.

Status. Select the down arrow to choose an action status. Open actions are those that require active monitoring or for which some response is pending. Closed actions are completed or resolved.

Inactive. Select this check box to make the action inactive. Inactive actions are unavailable when creating or editing ticket records. (Actions cannot be deleted if they have been associated with a ticket number; however, they can be made inactive.)

Available in Track It Groups. Select the check boxes for the Track It groups to which the action belongs.
Copying Track It Actions to Other Properties

When the OPP_MHOT Multi-property add-on license is active, you can copy Track It actions to other properties. To do so, mark an X in the X column for those actions you want to copy. Select the Copy button to display the Properties list. Select the properties to copy the actions to.

See Also

Track It Dashboard
Valet
Types Setup
Location Setup
Track It Defaults Setup
