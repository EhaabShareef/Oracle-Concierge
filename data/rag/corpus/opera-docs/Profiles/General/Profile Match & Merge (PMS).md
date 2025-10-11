# Profile Match & Merge (PMS)

**Topic**: Profiles
**Category**: General
**Source**: Profiles\General\Profile Match & Merge (PMS).md
**Generated**: 2025-10-09T10:55:24.469Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Profiles

---

## Documentation Content

# Profile Match & Merge (PMS)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/profile_match_merge_(pms).htm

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
Profile Match & Merge (PMS)

Users at the property level in PMS can match and merge profiles in their database that are 10 days or older from when they were entered/updated, in batch process, using Profile Match & Merge. This feature is similar to the Background Processor Profile Automerge process in ORS, but is only available in PMS if the OPR<version number>ORS license code is not active. Likewise, this feature is not available in ORS as the Background Processor is used for profile merging instead. The Profile Match & Merge (PMS) feature is accessible in PMS by selecting Utilities > Processors > Profile Match Merge.

Prior to running the Profile Match & Merge process, the auto merge rule (criteria for matching and merging profiles) must be set up in Application Settings > Profiles > Auto Merge Rule:

NAME+FIRST+POSTAL_CODE = Last Name, First Name and Postal Code
NAME+FIRST+CREDIT_CARD = Last Name, First Name and Credit Card
NAME+FIRST+EMAIL_ID = Last Name, First Name and Email Address
NAME+FIRST+PASSPORT_NO = Last Name, First Name and Passport Number
NAME+CREDIT_CARD = Last Name and Credit Card
NAME+EMAIL_ID = Last Name and Email Address
NAME+PASSPORT_NO = Last Name and Passport Number
NAME+NAME_CODE =  Last Name and Name Code (internal id number for profiles)Profile Match & Merge Screen

At the Profile Match & Merge Status screen you can start the match and merge process, view the status of the job, and stop the process. Only one merge process is run at a time.

Columns are populated once the Start button has been selected.

Note: OPERA v5.5.0.0+ has the functionality for managing processors across schemas (synonym). Users in one schema can access another schema and select Utilities > Processors and Start and Stop the desired processor, independent of OPERA v5.5.0.0+.
Display Grid

Started By. Displays the Oracle user (schema name) who started the match and merge process.

Started On. Displays the date when the match and merge process was started.

Started At. Displays the time the match and merge process was started.

Status. Displays the status of the match and merge process, such as Waiting or Running. If the Status column is blank, then the processor is not running.
