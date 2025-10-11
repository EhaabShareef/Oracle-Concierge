# Profile Anonymization Scheduled Procedure

**Topic**: Profiles
**Category**: Processes & Workflow
**Source**: Profiles\Processes & Workflow\Profile Anonymization Scheduled Procedure.md
**Generated**: 2025-10-09T10:55:24.586Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Profiles

---

## Documentation Content

# Profile Anonymization Scheduled Procedure

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/profile_anonymization.htm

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
Profile Anonymization Scheduled Procedure

To protect personal information for guests, a guest profile’s data can be made private through data anonymization. The Profile Anonymization feature uses data anonymization to encrypt or remove a guest’s personal information from the database so the guest can remain anonymous.

The scheduled procedure Anonymize Profile Information is available from the menu Utilities > Utilities > OPERA Scheduler, in the Profile group. This routine anonymizes sensitive data on the requested profiles.

When the PROFILES > PERSONAL INFORMATION PROTECTION application parameter is active, this procedure is automatically activated and scheduled to run on a nightly basis.

The automatically created job is linked to the chain from where the parameter was activated. There is one instance of this job created per chain. Each instance of the job only processes the profiles belonging to that chain. To change the time/frequency of the scheduled procedure, select the Schedule button and modify the Start and Repeat sections. When scheduled, the procedure attempts to anonymize all profiles with the status of Anonymization Requested. If a profile is requested to be anonymized but cannot be, this is logged.
