# Edit Interface for OXI HUB

**Topic**: Edit
**Category**: Data Exchange
**Source**: Edit\Data Exchange\Edit Interface for OXI_HUB.md
**Generated**: 2025-10-09T10:55:18.495Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Edit

---

## Documentation Content

# Edit Interface for OXI_HUB

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/edit_interface_for_oxi_hub.htm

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
Edit Interface for OXI_HUB

To add properties to a global interface go to menu option Interface Configuration>Edit Interface.

Example: Interface Configuration menu.

The global interfaces OXI-OPERA, OXI_V6, and OXI-V7 are already pre- configured during the installation. To select a viewlist of properties that are available for this global interface, you can choose between the following options:

(Interface ID) Properties - this option will show only properties that have a PMS type matching this interface ID. For example, if a property is linked to PMS type V6 it will show under the OXI-V6 interface ID.
Other Interface Properties - shows all properties that are linked to interface IDs
Non Configured Properties - shows only properties that have not been linked to an interface ID yet
To link properties to your selected global interface, select into the first column on the left for each property record that shall be linked. An X will appear for each selection you make.

Example: Edit Interface Setup Screen.

When adding a new property to the global interface you will automatically be prompted with the next step for Queue Setup.

If a property was already configured for another interface ID before, the queue setup for it will be updated automatically while you are linking this property to the new interface ID.
Fields

Interface. This is the global interface ID.

Interface Description. The description of the interface will automatically populate when you select a defined interface ID.

ORS Property. Name of the ORS Property.

External Property. Name of the External Property.

Message Format. This is defaulted to XML.

Machine. Machine ID. To manually update the Machine ID, the processor must be stopped before it can be updated. This can be dynamically, whereby the interface is stopped automatically, and restarted when all messages have been processed without user intervention. For further details on the dynamic reassignment of threads see Setup Queue & Failover Methods.

Note: Thread and Property definition can also be done as part of the OXI_HUB Interface Setup process.
Buttons

XML Version. Select an XML version for this interface.

See Also

Setup_Queue_&_Failover_Methods
