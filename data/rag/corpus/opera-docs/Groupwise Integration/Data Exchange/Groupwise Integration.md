# Groupwise Integration

**Topic**: Groupwise Integration
**Category**: Data Exchange
**Source**: Groupwise Integration\Data Exchange\Groupwise Integration.md
**Generated**: 2025-10-09T10:55:20.178Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Groupwise Integration

---

## Documentation Content

# Groupwise Integration

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/groupwise_integration.htm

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
Groupwise Integration

Integrating OPERA S&C with Novell Groupwise®

Integrating OPERA S&C with Novell Groupwise® allows you to exchange Contact and Activity information between the two applications. Activity and Contact information you designate is quickly synchronized when you select the Synch button from the Groupwise Synch screen (select Customer Management>Groupwise to access this screen).

Note: This feature requires that the application setting Activity>PIM Interface Type be set to Groupwise to enable access from the S&C menu bar.

OPERA - Groupwise integration is enabled through the separately available Novell Groupwise Interface.

OPERA - Groupwise integration provides bidirectional communication between the Groupwise and OPERA databases. The feature uses an Active-X control or a small executable file to move data between the OPERA and Groupwise databases. This file is loaded to the user's local hard drive the first time the OPERA - Groupwise synchronization feature is invoked, and any time thereafter that an updated file is detected. Downloading and configuration require no user intervention and take only a few minutes. For security, the user's permission is requested before files are written to their hard drive.

Note: If there is any discrepancy between the parallel information stored in the OPERA database and in the Groupwise database (for example, if conflicting changes are made to the parallel Groupwise and OPERA Contact records), the OPERA data will take precedence.
Which Functions are Synchronized?

The following tables summarize the functions that are synchronized by OPERA - Groupwise integration:

Contacts

OPERA to Groupwise

Groupwise to OPERA

Add New Contact

Change Contact Details

Delete Contact

 

 

Activities and To Do Items

OPERA to Groupwise

Groupwise to OPERA

Add New Activity or To Do Item

Change Activity or To Do Item Details

Delete Activity or To Do Item

 

Note: A Contact, Activity, or To Do item that has been deleted in Groupwise will re-appear in Groupwise if the Contact, Activity, or To Do item details are later changed in OPERA.

See Also

Using OPERA - Groupwise Integration
