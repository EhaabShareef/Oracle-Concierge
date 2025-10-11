# Image Setup

**Topic**: Image
**Category**: Setup
**Source**: Image\Setup\Image Setup.md
**Generated**: 2025-10-09T10:55:20.644Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Image

---

## Documentation Content

# Image Setup

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/ifc_image_setup.htm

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
Image Setup

From IFC Monitor screen go to File>Configuration>Image.

The image functionality processes the printable reservation information and delivers the in formation in the methods print, fax, and email. In this screen you can setup the various queues.

Example: Image setup tab.

Interface:

All entries in this section are preset during the installation and are therefore read-only fields, as they don’t need to be changed again.

Image Queue. Enter the queue name used for images as <Name of the interface monitor machine followed> by \IMAGE.

Print Queue. Enter the MSMQ name used for print jobs as <Name of the interface monitor machine> followed by \PRINT.

Email Queue. Enter the email queue name as <Name of the interface monitor machine> followed by \EMAIL

Fax Queue. Enter the fax queue name as <Name of the interface monitor machine> followed by \FAX

Response Queue. Enter the name of the queue where the image processor will send a response to as <Name of the interface monitor machine> followed by \CRO. This queue is used if the image system is unable to generate a reservation slip for either of the secondary delivery methods. In this case ORS receives a warning message from this queue.
Logging:

Log Directory. The desired log directory path of the Central Interface Log. This is preset during installation but can be changed if needed.

Log Level. Set the log type used in the log file.

Options are: Error, Warning, Message, Debug, or Trace, where warning has the most limited and trace the most detailed information in the log file. Each level selected includes information from the level below. The general setting is ‘Message’. If very detailed information were required for some time in order to trouble-shoot the interface, the level ‘Debug’ would be set.
Temp File Path. Select a directory for use of the delivery software for temporary file storage during transmission of fax, print, and email services.
Image Processing:

Hide Credit Cards. You can determine whether credit card numbers shall be shown fully during data transmission.

Select Yes to mask the credit card.
Select No to display the entire credit card number during transmission.
See Also

Central Monitor/IFC Monitor
