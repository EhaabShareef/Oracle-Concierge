# Post Installation

**Topic**: Post
**Category**: General
**Source**: Post\General\Post Installation.md
**Generated**: 2025-10-09T10:55:24.035Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Post

---

## Documentation Content

# Post Installation

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/post_installation_running_oeds_wizard.htm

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
Post Installation

After installation, run the OEDS Wizard.

Note: There is a Setup.EXE that you will run for a new installation and an Upgrade.CMD that you will run for upgrades. When installing, the wizard should be given administrative rights. All other screens will remain the same.

The OEDS Wizard creates an Application Pool called "OEDS" and attaches it to all virtual directories it creates. This topic shows how to view the OEDS application pool and verify it is attached to the virtual directory.
Viewing the OEDS Application Pool

To view the OEDS application pool

Go to the Server Manager by expanding the Roles>Web Server (IIS) tree.
Select Internet Information Services (IIS) Manager.
From the Internet Information Services (IIS) Manager screen, select Application Pools.

Verifying the OEDS Application Pool

To verify the OEDS Application Pool is attached to the virtual directory, follow these steps:

Right click the virtual directory and select Manage Application>Advanced Setting.

On the Advanced Settings screen, you should see "OEDS" displayed across from the Application Pool.
