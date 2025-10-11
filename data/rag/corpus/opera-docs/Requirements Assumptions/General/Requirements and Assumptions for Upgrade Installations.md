# Requirements and Assumptions for Upgrade Installations

**Topic**: Requirements Assumptions
**Category**: General
**Source**: Requirements Assumptions\General\Requirements and Assumptions for Upgrade Installations.md
**Generated**: 2025-10-09T10:55:25.649Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Requirements Assumptions

---

## Documentation Content

# Requirements and Assumptions for Upgrade Installations

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/oeds_requirements.htm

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
Requirements and Assumptions for Upgrade Installations

Listed below are the requirements and assumptions when installing the OEDS interface.
Hardware

For PMS sites, the hardware will be provided by Expedia. For ORS sites, the regional Oracle office will determine the requirements.
Operating Systems

Installing OEDS requires installing one of the following operating systems with latest service packs and security patches:

Windows 2000
Windows XP
Windows 2003 ServerSoftware

Before running the OEDS Wizard, you must install the following items in the order listed, with the latest service packs and security patches:

Internet Explorer 5.5 or higher (installed with the Windows operating system.)
Internet Information Services (ISS) 5.0+
MSMQ (2000) or Message Queuing (XP, 2003)
.NET 2.0
Oracle Client
Note: For installations using versions 3.6 or lower, Oracle Client 9i must be installed. For installations using versions 4.0 or higher, Oracle Client 10g must be installed.
Secure Sockets Layer Certificate

The Secure Sockets Layer (SSL) certificate for IIS can be immediately granted by an SSL issuer once IIS has been installed.

Note: It is assumed that this will be done by Expedia for PMS or ORS.
OPERA Electronic Distribution Suite Wizard

OPERA Electronic Distribution Suite (OEDS) should only be installed after installing IIS, .Net 2.0, and the Oracle Client. Access the OPERA application server on-site and go to the micros/opera/tools directory. In the OEDS folder, copy the OEDS.zip file over to the ADS Interface PC and extract the contents to a temporary directory.
For Upgrade Installations Only

For an upgrade installation from versions higher than 3.0.0e4 or 2.6.2e16, use the Upgrade Opera Electronic Distribution Suite file located in the Tools folder on the OPERA Applications server. This launches the OEDS Wizard and contains the most current version.

Important Note: The Upgrade Wizard should not be used to upgrade from versions lower than 3.0.0e4 or 2.6.2e16. If upgrading from a version lower than these, DO NOT continue. You must first perform the steps described in Performing a Manual Uninstall, and then follow the steps described in Performing a New OEDS Installation.

For upgrades, you MUST clear all MSMQs that are used for the OPERA GDS Interface before running the wizard. Therefore, process any Type B failed reservations using the 2C Monitor.

Even though the OEDS Wizard automatically stops the Web Services, Oracle recommends that these are manually stopped prior to running the OEDS Wizard.

The following concepts and procedures are associated with this section:

Microsoft Message Queuing Services (MSMQs)
Requesting and Installing the Secure Sockets Layer (SSL) Certificate
Microsoft .Net Framework Version 2.0
