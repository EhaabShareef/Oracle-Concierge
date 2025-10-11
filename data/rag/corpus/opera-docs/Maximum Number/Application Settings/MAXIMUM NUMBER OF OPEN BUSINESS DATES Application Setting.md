# MAXIMUM NUMBER OF OPEN BUSINESS DATES Application Setting

**Topic**: Maximum Number
**Category**: Application Settings
**Source**: Maximum Number\Application Settings\MAXIMUM NUMBER OF OPEN BUSINESS DATES Application Setting.md
**Generated**: 2025-10-09T10:55:21.708Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Maximum Number

---

## Documentation Content

# MAXIMUM NUMBER OF OPEN BUSINESS DATES Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/maximum_number_of_open_business_dates_param.htm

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
MAXIMUM NUMBER OF OPEN BUSINESS DATES Application Setting

Group.  END OF DAY

Type.  Setting

Application.

PMS

Description. Maximum Number of Open Business Dates.

Internal Name. MAXIMUM_NUMBER_OF_OPEN_BUSINESS_DATES

Property Determination. Any number of business dates can be open in OPERA as long as the Run Additional Procedures step of the night audit has completed successfully for the business dates and the Print Final Reports step is the only procedure left in the night audit. By defining a numeric value for this application setting, only the number of business dates can be open and night audits cannot keep being run for the property. To run another night audit, the oldest open business date must be closed/completed, i.e.; Complete the Print Final Reports process.

In the event there are any open business dates,, the value for the setting may be increased up to the maximum allowed value or edited to set to the same number as the current open business dates, however cannot be edited to set to less than the number of current open business dates. The setting may be nullified to completely remove this restriction.

Income audit cannot be activated while there is any open business date.

Activation / Inactivation Rules. 

<none>

Available Values.

Enter a positive numeric value (1-365) that indicates the maximum number of Open Business Dates that are allowed. This setting may be left blank indicating that there is no specific number of business dates that can remain open.

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

Available only when the End of Day > Income Audit application function is set to N.

Affected Areas

Menus / Screens / Fields.

End of Day > Night Audit

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

<none>
