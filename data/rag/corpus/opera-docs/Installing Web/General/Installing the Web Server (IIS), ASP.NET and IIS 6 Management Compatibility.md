# Installing the Web Server (IIS), ASP.NET and IIS 6 Management Compatibility

**Topic**: Installing Web
**Category**: General
**Source**: Installing Web\General\Installing the Web Server (IIS), ASP.NET and IIS 6 Management Compatibility.md
**Generated**: 2025-10-09T10:55:20.870Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Installing Web

---

## Documentation Content

# Installing the Web Server (IIS), ASP.NET and IIS 6 Management Compatibility

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/installing_the_IIS_web_server.htm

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
Installing the Web Server (IIS), ASP.NET and IIS 6 Management Compatibility

This topic details the procedure for installing the Microsoft Internet Information Services (IIS) Web Server, ASP.NET framework, and IIS 6 Management Compatibility.

To Install Microsoft Internet Information Services (IIS) Web Server, ASP.NET and IIS 6 Management Compatibility

From your Windows server, select Start>Server Manager>ROLES.
On the right-side of the screen, select Add Roles.
Select Server Roles on the left-side of screen.
Select the Web Server (IIS) option.
Accept the prompt to "Add features required for Web Server (IIS)."
Select Next. The Add Roles Wizard dialog opens.
From the Add Roles Wizard dialog, select Add Required Features.
Select Next.
Under Application Development, select ASP.NET. The Add Roles Wizard dialog opens.
 From the Add Roles Wizard dialog, select Add Required Role Services.
 Under Security, select Windows Authentication.
  Under Management Tools, select IIS 6 Management Compatibility. Leave all items under Management Tools selected and select Next.
 Select Install to install the IIS server.
 When installation completes, select Close.
