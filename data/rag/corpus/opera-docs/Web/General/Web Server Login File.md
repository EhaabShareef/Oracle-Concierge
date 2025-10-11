# Web Server Login File

**Topic**: Web
**Category**: General
**Source**: Web\General\Web Server Login File.md
**Generated**: 2025-10-09T10:55:29.033Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Web

---

## Documentation Content

# Web Server Login File

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/web_server_login_file.htm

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
Web Server Login File

Depending on the SFA system configuration, it is possible to allow receiving properties to reply to the lead via a web page on the originating RSO or SFA center web server. With Web Lead Reply, the recipient has real-time access to an interactive web page that allows direct communication with the OPERA database. The Lead screen Current Lead Status and the Turn Down Code (if appropriate) are automatically updated based on recipient interaction with the Web Lead Reply web page.

The use of this feature requires that the lead originator provide an operational web server set-up per Oracle technical specifications for the SFA.

When the Leads>Lead Login User is set to a specific user ID, then the user's information is stored in the database and the lead URL retrieves it from the database when replying to a lead. In addition, the user whose login and password are specified must have sufficient rights to create and edit bookings in order to enable interaction with the OPERA database when lead replies are received.

See Also

Managing Leads
Adding and Sending Leads
Edit a Lead
SFA Leads Configuration
