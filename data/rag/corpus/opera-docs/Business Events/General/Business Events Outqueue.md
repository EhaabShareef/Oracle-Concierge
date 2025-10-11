# Business Events Outqueue

**Topic**: Business Events
**Category**: General
**Source**: Business Events\General\Business Events Outqueue.md
**Generated**: 2025-10-09T10:55:15.455Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Business Events

---

## Documentation Content

# Business Events Outqueue

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/business_events_outqueue_oxi_hub.htm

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
Business Events Outqueue

This screen shows all business events and their detailed data elements that have been created in ORS. If the OXI_HUB service is running for a particular interface, the business event will never be visible here, as it will be processed immediately. If business events are created for interfaces that are not running, these will be visible with all their details in this screen.

This tab is used as an indicator to determine whether the OXI_HUB Queue service is running.

Example:  Business Events Outqueue in the Message Status screen.

The upper part of the Business Event Outqueue screen contains a Search Filter framed in yellow. Here you can filter out specific messages you would like to see on the status screen. Search fields will work with lower or Upper case entries. Also partial string entries will be used for best match in picklist and be autopopulated if available.
Search Filter

Enqueue from. Start date for transmitted messages.

Enqueue to. End date for transmitted messages.

IFC / Subscriber. Represents the Interface ID.

Action Type. The specific business event for this transaction.

Property. The property ID provided by the external system.

Chain. A Chain Code filter.

Module. Module the filter should be set for. This option shows a list of all available interface modules (e.g., reservations, profiles, results, etc.). A module would only be shown if a message for that module has already been processed. The module is required when using the ‘Msg contains’ search and you have multiple interfaces active.

Status. Filter for a message status such as FAILED, SUCCESS, WARNING.

Action ID from. Starting business event action ID for this display filter.

Action ID to. Ending business event action ID for this display filter.

Note: The middle part of the Business Event Outqueue screen is the real message status screen and shows the process status of business events. The Search Filter can be set to help find certain business events in this status screen.
Message Status Display Grid

Interface ID. The interface ID this message was created for. This is useful in case you have multiple interfaces running.

Property. External system property ID this message was sent from.

Module. Data module of incoming message. This identifies the kind of message received (e.g., Reservation, Profile, Rate, Allotment, Rate Restriction, Inventory, Result).

Note: When updating profiles in ORS, one message will be sent per subscribed database when in GHA mode.  And one message will be sent for each property in the subscribed database when NOT in GHA mode.

Action. Actual business event description.

Action ID. Internal number of the business event is shown

Status. Shows the status of the message transmission.

READY - the OXI_HUB processor did not yet pick up the business event or the processor is down.

Enqueue Time. Time when the message was enqueued by the OXI_HUB queue service

Dequeue Time. Time when the message was dequeued by the OXI_HUB queue service

Auto refresh. Select this function in order to see the status screen automatically updated whenever you toggle between the message status tabs.

Auto display XML. Select this function to automatically display the upper part of the XML message when you move between records in the message status screen.

See Also

Running_and_Maintaining_the_OXI_HUB_Interface
