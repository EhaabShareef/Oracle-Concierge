# IFC8 and OPERA IFC Controller Messages When an Interface is Started or Stopped

**Topic**: Ifc8 Opera
**Category**: Data Exchange
**Source**: Ifc8 Opera\Data Exchange\IFC8 and OPERA IFC Controller Messages When an Interface is Started or Stopped.md
**Generated**: 2025-10-09T10:55:20.616Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Ifc8 Opera

---

## Documentation Content

# IFC8 and OPERA IFC Controller Messages When an Interface is Started or Stopped

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/ifc_understanding_ifc8_and_opera_ifc_controller_messages_when_an_interface_is_started.htm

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
IFC8 and OPERA IFC Controller Messages When an Interface is Started or Stopped

Refer to the following table for information on the messages that are created when an interface is started or stopped.

 

IFC8 Status

OPERA IFC Controller Status

OPERA Status

1

 

Controller starts. It updates the status of all interfaces running on that machine to ‘STOPPED’.

STOPPED

2

IFC8 starts and sends a LinkEnd message to the controller.

LinkEnd

Note: This is an internal status maintained by the controller.

STOPPED

3

IFC8 sends a LinkDescription message.

If the LinkDescription message from IFC8 is successful, then the internal status is updated to LinkEstablished. Otherwise, the status will remain LinkEnd.

STOPPED

4

IFC8 sends all of the schema messages.

The schema messages will only be processed if the internal status is LinkEstablished.

STOPPED

5

IFC8 sends a LinkAlive message.

If the internal status is LinkEstablished the controller will send a LinkAlivemessage  back to the interface.

If the Web Service is down for whatever reason, the controller will update the internal status to LinkAliveRequest.

RUNNING

6

IFC8 sends regular messages.

The internal controller status should be LinkAlive for the messages to be processed, otherwise the message will be rejected and the controller will send a LinkEnd to the interface.

 

7

 

Interface license code will expire in XX days.

Note: Use of an interface without a valid license code is allowed for a 30 day grace period. The interface will run successfully during the grace period only. A broadcast message will be set in OPERA at the startup of an interface if it does not have a valid license code to notify users that the license will expire in a set time.

 

 

See Also

Interface Status Screen
Understanding the IFC8 Program
