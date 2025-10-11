# Stay Suspension

**Topic**: Stay Suspension
**Category**: General
**Source**: Stay Suspension\General\Stay Suspension.md
**Generated**: 2025-10-09T10:55:27.638Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Stay Suspension

---

## Documentation Content

# Stay Suspension

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/staysuspension_stagestay.htm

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
Stay Suspension

The Stay Suspension screen shows records that were rejected by OPERA. For example, a record might not be processed because the check in date is after the booking date. This screen also gives you access to the errors that occurred when processing records. Once you resolve the causes of the errors, you can resubmit the record directly from this screen by selecting Reprocess.

To open the Stay Suspension screen, in operations mode, select Membership>Stay Suspension.
Selection Criteria

Note: When selecting the LOVs on the Stay Suspension screen, "Codes are not configured. Please check configuration" may appear. This indicates that there are no currently valid options to select from for that field.

Property. Select the LOV if you want to search by property.

Stay Status. Select the LOV if you want to search by stage status, such as SUSPENDED.

Record Type. Use the LOV to choose the record type you want to search for. Record types correspond to reservation statuses.

Import Date. Select the import date to narrow your search to a specific date.

Suppress Success Messages. Select this check box if you do not want to receive the system message stating that the stay record has been successfully processed. When unchecked, the message appears after editing and preprocessing the stay record.

Buttons and Screens

Errors.  Select this button to see the errors that occurred while processing a reservation or stay record.

Reprocess. After you select Edit (see below) and make corrections to resolve the errors, select Reprocess to refresh the Stay Suspension screen with the new results.

Edit. Select this button to open the Stay Records Edit screen where you can make corrections and reprocess the stay record.  Select the Profile button to view the client's information in the profile screen . Select the Process button to implement your changes.

Note: When selecting the LOVs for Rate Code, Market Code, and Currency Code, the message "Codes are not configured. Please check configuration" may appear. This indicates that there are no currently valid options to select from for that field. For example, when working with rate codes, there may no longer be any rate details that were valid for the period of the reservation and that are still valid to choose from.

Delete. Select this button to permanently remove the record.

Summary. Select this button to open the Error Summary screen that lists a description of all the errors that occurred while processing your reservations and stay records. Select By Resort to determine the total errors that occurred for each property.

See Also

History - Stay Info
Stay Record
