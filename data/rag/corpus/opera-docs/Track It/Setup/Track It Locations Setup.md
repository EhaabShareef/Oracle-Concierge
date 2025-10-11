# Track It Locations Setup

**Topic**: Track It
**Category**: Setup
**Source**: Track It\Setup\Track It Locations Setup.md
**Generated**: 2025-10-09T10:55:28.081Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Track It

---

## Documentation Content

# Track It Locations Setup

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/trackit_locations_setup.htm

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
Track It Locations Setup

The Track It function is available when the General>Track It application function is set to Y.

Select Configuration>Setup>Track It>Locations to set up the locations that can be associated with Track It ticket records.

Track It locations identify the places where Parcel, Baggage and Lost items or Valet- managed vehicles are being held. For example, Parcel, Baggage, or Lost locations might include Storage Room, Front Desk, Building A, Conference Services Office, Purser, etc. Valet locations might be North Lot, Lower Level Row 3, Car Wash, or Porte Cochï¿½re.  A location can be associated with multiple Track It groups.

You can configure an unlimited number of locations for each Track It group (i.e., Parcel, Baggage, Lost and Valet).
Search Criteria

Property. Available when the OPP_MHOT Multi-property add-on license is active. Select the down arrow to choose the property to display Track It locations. The default is your log in property.

Show Inactive. Select this check box to display only the inactive locations.
Fields

X. Mark an X in this field to select a location when copying, moving, or deleting locations. Use the All and None buttons to select or un-select all records.

Code. Unique code that identifies the location.

Description. Description of the location.

Valet/Parcel/Baggage/Lost. An X in these columns indicates the Track It groups to which the location belongs.

Seq. Sequence number that determines the position of the location in lists. Edit the location or use the Move Up and Move Down buttons to change the sequence number of the location.
Adding and Editing Track It Locations

To create a new location, select the New button. To edit an existing location, highlight your choice and select the Edit button. The Track It Locations Setup - New or Track It Locations Setup - Edit screen appears.

Code. Unique code that identifies the location.

Description. Description of the location.

Sequence. Sequence number that determines the position of the location in lists. You can also use the Move Up and Move Down buttons on the Track It Locations Setup screen to change the sequence number of the location. If no sequence number is assigned to a location, it is displayed in alphabetical order following those locations that have a sequence number.

Inactive. Select this check box to make the location inactive. Inactive locations are unavailable when creating or editing ticket records. (Locations cannot be deleted if they have been associated with a ticket number; however, they can be made inactive.)

Available in Track It Groups. Select the check boxes for the Track It groups to which the location belongs.
Copying Track It Locations to Other Properties

When the OPP_MHOT Multi-property add-on license is active, you can copy Track It locations to other properties. To do so, mark an X in the X column for those locations you want to copy. Select the Copy button to display the Properties list. Select the properties to copy the locations to.

See Also

Track It Dashboard
Valet
Action Setup
Types Setup
Track It Defaults Setup
