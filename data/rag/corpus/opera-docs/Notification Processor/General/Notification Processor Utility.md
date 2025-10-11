# Notification Processor Utility

**Topic**: Notification Processor
**Category**: General
**Source**: Notification Processor\General\Notification Processor Utility.md
**Generated**: 2025-10-09T10:55:22.556Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Notification Processor

---

## Documentation Content

# Notification Processor Utility

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/notification_processor_utility.htm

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
Notification Processor Utility

Available when the Lead > Notification application parameter is set to Y and the user has been granted the Utilities > Notification Processor permission, the Notification Processor Utility is used for seeing the status of the notification processor. Also, the user will be able to start or stop the processor for a schema.
Notification Processor Screen

Started By. Schema in which the Notification Processor has been started.

Last Run. Date when the processor was last run.

Next Run. Time when the processor will run next.

Status. Current status of the processor.

Waiting - Processor has been started. It automatically switches to ‘Running’ in predefined time intervals. The time intervals are calculated from the lowest notification time set on any active notification divided by half. For example, if the lowest notification time is ‘1 hour after lead receipt’, the processor would switch from waiting to running every 30 minutes. Once processing begins, Waiting is replaced by Running.
Running - Processor has been started and is checking for notifications to process.
Instance. ID number for the number of instances the process has been ran.

See Also

Lead Notifications
