# Microsoft's Data Execution Prevention

**Topic**: Microsoft'S Data
**Category**: General
**Source**: Microsoft'S Data\General\Microsoft's Data Execution Prevention.md
**Generated**: 2025-10-09T10:55:22.080Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Microsoft'S Data

---

## Documentation Content

# Microsoft's Data Execution Prevention

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/microsoft_s_data_extraction_prevention_1.htm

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
Microsoft's Data Execution Prevention

Data Execution Prevention (DEP) is a set of hardware and software technologies that perform additional checks on memory to help prevent malicious code from running on a system. In Microsoft Windows XP Service Pack 2 (SP2) and Microsoft Windows XP Tablet PC Edition 2005, DEP is enforced by hardware and by software.

The primary benefit of DEP is to help prevent code execution from data pages. Typically, code is not executed from the default heap and the stack. Hardware-enforced DEP detects code that is running from these locations and raises an exception when execution occurs. Software-enforced DEP can help prevent malicious code from taking advantage of exception-handling mechanisms in Windows.
DEP Solutions

In some regions, they are disabling DEP by default at the time of the OS build.  That can be done by setting one of these two values in the c:\boot.ini (hidden file). This requires a reboot of the server.

/noexecute=OptIn
or
/noexecute=AlwaysOff

The other option is to allow Screen Painter to bypass DEP.  (Other programs may also need to be given the same access.) This is done by the following process.

Instructional Procedures

Right-click on My Computer and select Properties.
Go to the Advanced tab then click on Performance.
Select Data Execution Prevention and click Add.
Select and add the Screenwiz executable.

See Also

Screen Painter Specifications
