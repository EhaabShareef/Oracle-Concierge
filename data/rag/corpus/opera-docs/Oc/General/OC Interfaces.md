# OC Interfaces

**Topic**: Oc
**Category**: General
**Source**: Oc\General\OC Interfaces.md
**Generated**: 2025-10-09T10:55:22.605Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Oc

---

## Documentation Content

# OC Interfaces

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/support_utility_oc_interface.htm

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
OC Interfaces

Note: If the database connection has not been established, connect to the database by providing the required connection credentials when the database dialog box appears.

Use any of the following methods to navigate to OC interfaces:
From the SU search page, select the OC interface, such as OCI Post, you wish to look at and click Go.
or

Select the OPERA Interfaces menu.
Under the OPERA Interfaces tree information, select the OC Interfaces you wish to look at.

OCI POST

Note: If the database connection has not been established, connect to the database by providing the required connection credentials when the database dialog box appears.

Use any of the following methods to navigate to the OCI Post  interface:
From the SU search page, select the OC interface, such as OCI Post, you wish to look at and click Go.
or

Select the OPERA Interfaces menu.
Under the OPERA Interfaces tree information, select the OC Interfaces tree information and then select the OCI POST you wish to run.

Select any of the Operation Types from the drop-down list.
Enter the URL to post the message.
Select the Media Type from the drop-down list.
Click the Indent and Structure icon in the Request xml text area to check the structure of the XML request message and indentation.
 It validates the details of missing tags and line numbers if the structure (tags) is not correct and displays an XML Structure Validation dialog box.
 It also indents the XML request message.
Click the XSD Validation icon to check the validation of Request XML Message against XSD (XSD files are already uploaded for Sample Messages respectively).
Click Upload XSD File icon to upload your XSD file against Request XML Message and click Open. Click XSD Validation icon to validate XML message against XSD.
Click the Authentication icon to authenticate the posting of message.
Enter your Username and Password and click Authorize.
Click the Run icon. This displays the Response Message, Response Code, and Response Received in Response XML text area.
 Once the message is successfully posted, you can see a green checkmark on the top right corner.

 If the message is not posted, you can see a cross mark on the top right corner.
