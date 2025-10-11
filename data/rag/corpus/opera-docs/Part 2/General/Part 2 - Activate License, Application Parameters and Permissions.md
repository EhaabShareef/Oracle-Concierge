# Part 2 - Activate License, Application Parameters and Permissions

**Topic**: Part 2
**Category**: General
**Source**: Part 2\General\Part 2 - Activate License, Application Parameters and Permissions.md
**Generated**: 2025-10-09T10:55:23.777Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Part 2

---

## Documentation Content

# Part 2 - Activate License, Application Parameters and Permissions

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/obi_part_2_activate_app_param_perm_license.htm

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
Part 2 - Activate License, Application Parameters and Permissions

In part 2, you will activate the OBI Client license, set application parameters and grant your user the required permission as indicated below:

Licenses

Activate the OBP_CBI (OBI Client) license
All other OBI licenses must be Inactive on the client side
Application Parameters

The General>OBI CLIENT SETUP parameter is set to Y.
The OBI Client>OBI EXPORT RECEIVER SERVER NAME setting is configured.
Note: The above setting is the name of the application server that will point to an 11g Database containing the 11g OBI and OPERA schemas. The name of the application server should follow an "https://[app_server_name]" convention. It will also host the OXI-HUB Servlet, which you will use to configure your exports from PMS.

Permissions

The OBI Client Group>OBI CLIENT SETUP permission is granted to the user.
Show Me

OBI Cloud Setup Part 2
