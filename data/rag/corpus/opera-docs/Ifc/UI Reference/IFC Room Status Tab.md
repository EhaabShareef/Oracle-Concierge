# IFC Room Status Tab

**Topic**: Ifc
**Category**: UI Reference
**Source**: Ifc\UI Reference\IFC Room Status Tab.md
**Generated**: 2025-10-09T10:55:20.602Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Ifc

---

## Documentation Content

# IFC Room Status Tab

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/understanding_the_web_config_room_status_tabbed_area.htm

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
IFC Room Status Tab

The Room Status area enables changing the configuration of the room status.

Send Room Status. Selecting this check box will send Checked In, Check Out, Out of Order, Out of Service, Clean, Dirty, Inspected, and Pickup (Entry-Code set up in the grid) to the Interface any time the room status is changed in OPERA. The Interface sends the message to the external system with the updated status of the room. This room status could then be reflected, for example, on a display floor panel for each floor as a reference for housekeeping attendants.

Note: This requires a standalone Interface to a Vendor that supports outgoing Room Status schema only (not through the same Interface that supports guest information and incoming Room Status messages).

Entry-Code. The code defined by the vendor to indicate the specific room status that is sent and received by the interface.

Status. The room status, such as Inspected, Clean, Dirty, Pickup, Out of Order, Out of Service, Do Not Disturb On, Do Not Disturb Off, Make Up Room On, Make Up Room Off, Turn-down Requested, Turn-down Not Required, or Turn-down Completed.

HSK Status. The housekeeping status, such as Occupied and Vacant.

Description. A free-form text description of the room status.

Select the New button to add a new entry or select the Edit button to modify an existing entry. The Custom Room Translation New or Custom Room Translation Edit screens appear. Select the Delete button to delete an existing entry.

See Also

Configuring New Interfaces
IFC Web Configuration Screen
