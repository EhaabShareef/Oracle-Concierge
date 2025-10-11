# Delete Membership Type Utility

**Topic**: Delete
**Category**: General
**Source**: Delete\General\Delete Membership Type Utility.md
**Generated**: 2025-10-09T10:55:18.079Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Delete

---

## Documentation Content

# Delete Membership Type Utility

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/mem_type_delete_utility.htm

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
Delete Membership Type Utility

Prerequisites
Permissions

The following permission must be granted to user:

MEMBERSHIP TYPE DELETE
Access the Delete Membership Type utility from the Utilities > Profile > Delete Membership Types menu option in OPERA Utilities.

When accessing the utility, you will be prompted to enter a password. Enter the password assigned to this utility and select OK.

Use the Delete Membership Type utility to select a membership type for deletion. This utility is useful when you wish to discontinue a membership program and entirely remove it from the system. Only a central membership type can be selected for deletion, and the membership type will be deleted from all profiles and reservations with which it is associated.

Note: Since the deletion of the membership type will require a lock of several records, be sure all users are logged off during this process. To completely remove the selected membership type from the system, you will need to run this utility for both ORS and PMS.

Membership Type. (Only central membership types are available for selection.) Select the down arrow and choose a membership type from the list of values. This is the membership type to be deleted.

Scheduler. Select to open the OPERA Scheduler and monitor the process of the membership type deletion job.

OK. Select to run the Delete Membership Type utility. A job will run in the OPERA Scheduler to delete the membership type.

When Ok is selected, the below warning message will display and prompt you to continue.

See Also

OPERA Scheduler
Preferences Utility
