# Microsoft Message Queuing Services (MSMQs)

**Topic**: Microsoft Message
**Category**: General
**Source**: Microsoft Message\General\Microsoft Message Queuing Services (MSMQs).md
**Generated**: 2025-10-09T10:55:22.074Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Microsoft Message

---

## Documentation Content

# Microsoft Message Queuing Services (MSMQs)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/oeds_message_queues_1.htm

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
Microsoft Message Queuing Services (MSMQs)

Microsoft Message Queuing Services (MSMQs) is a vital messaging infrastructure and a development tool for creating distributed, loosely-coupled, messaging applications for the Windows operating system. The OPERA Electronic Distribution Suite (OEDS) sends messages to these queues, which act as temporary storage locations used to ensure that messages reach their destination.

Message Queuing allows the OEDS software to communicate across heterogeneous networks and with computers that may be off-line, and provides guaranteed message delivery, efficient routing, security, transactional support, and priority-based messaging.

Note: This topic is geared towards Microsoft Windows 2000.
Installing Message Queuing Services

Important Note: Message Queuing Services must be installed prior to installing OEDS. If you are performing a upgrade, see Clearing OEDS-Related Message Queues.

To install Message Queuing services, follow these steps:

Select Start>Settings>Control Panel>Add/Remove Programs. The Add/Remove Programs window appears.
Select the Add/Remove Windows Components button.
The Windows Components Wizard appears. Select the Message Queuing Services check box and select the Next > button.
The Message Queueing Type screen appears. Select the Independent option button and then select the Next > button.
IMPORTANT: No other check boxes should be selected on this screen.

The Message Queuing Server screen appears. Select Message Queueing will not access a directory service, and then select the Next > button.
The Windows Components Wizard configures the appropriate components.

Once complete, the Completing the Windows Component Wizard screen appears. Select the Finish button to complete the installation.OEDS-Related Message Queues

By default, all OEDS-related message queues are created as Private Queues, and the Everyone User is assigned the Full Control permission. This occurs during the installation process.

Clearing OEDS- Related Message Queues

Important Note: OEDS-related message queues must be cleared prior to performing an upgrade installation. If you are performing a new installation, see Installing Message Queuing Services.

To clear the OEDS-related message queues, follow these steps:

Right-click on the My Computer icon and select Manage.
In the Computer Management window, expand the Services and Applications, Message Queueing, and Private Queues directories.
Note: By default, all OEDS-related message queues are created as private queues.

Further expand all of the OEDS-related private queues, as shown below.

In the expanded Private Queue directory, right-click on each queue and select All Tasks>Purge.
The MSMQ Admin prompts, "Are you sure you want to delete all messages in the queue?". Select the Yes button.
Repeat these steps until all OEDS-related queues are cleared.

See Also
Requirements and Assumptions for Upgrade Installations
