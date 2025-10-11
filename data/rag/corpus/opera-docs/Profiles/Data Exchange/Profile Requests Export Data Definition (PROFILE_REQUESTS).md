# Profile Requests Export Data Definition (PROFILE REQUESTS)

**Topic**: Profiles
**Category**: Data Exchange
**Source**: Profiles\Data Exchange\Profile Requests Export Data Definition (PROFILE_REQUESTS).md
**Generated**: 2025-10-09T10:55:24.424Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Profiles

---

## Documentation Content

# Profile Requests Export Data Definition (PROFILE_REQUESTS)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/profile_requests_data_definition.htm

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
Profile Requests Export Data Definition (PROFILE_REQUESTS)

The Profiles Requests Export is automatically generated and transmitted to the application server during the Night Audit procedure in OPERA. But this export can be manually run by selecting Miscellaneous>File Export>General or Configuration>External>Export Files. This export file is available on-demand, to allow for external and local resources to produce more up to the minute information in case of an emergency. The file transfer from OPERA to the database is completed by using the OPERA OXI_HUB Interface, with an HTTP address that is setup for the actual export file itself (see Export Files for details).

PROFILE_REQUESTS File Header and Detail Data

See the Profile Requests Export File Header and Detail Data

 See Also

Export Files
