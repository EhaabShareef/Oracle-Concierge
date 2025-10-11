# Change Encryption Key

**Topic**: Change
**Category**: General
**Source**: Change\General\Change Encryption Key.md
**Generated**: 2025-10-09T10:55:16.016Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Change

---

## Documentation Content

# Change Encryption Key

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/change_cc_encryption_key_utility.htm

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
Change Encryption Key

This utility allows users belonging to the Supervisor user group with access to Utilities to select Utilities > Change Encryption Key to re-encrypt existing sensitive data with the active key or generate a new key. This opens the Change Encryption Key screen with options for New and Re-encrypt.

New. This button generates a new key across the schema for all newly entered sensitive data from this time onward. This button is not available (greyed out) once the Re-encrypt button is clicked and is running. The New button can be used without following with Re-encrypt, which allows all newly entered sensitive data to be stored with the new key and the existing sensitive data is encrypted with the previous key (multiple key support).

Re-encrypt. This button re-encrypts all the existing sensitive data with the current active key at the schema level (all Chains and all the properties belonging to them). This button can be used without first initializing New. A Re-encrypt status bar appears when the re-encryption process is running.

Users can be in the system during either process.
