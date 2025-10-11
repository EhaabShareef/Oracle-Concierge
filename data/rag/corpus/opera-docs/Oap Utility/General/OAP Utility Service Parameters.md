# OAP Utility Service Parameters

**Topic**: Oap Utility
**Category**: General
**Source**: Oap Utility\General\OAP Utility Service Parameters.md
**Generated**: 2025-10-09T10:55:22.577Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Oap Utility

---

## Documentation Content

# OAP Utility Service Parameters

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/oap_utility_service_parameters_3.htm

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
OAP Utility Service Parameters

Refer to the following image and the table below for information on entering the OAP Utility Service parameters.

Field

Description

Log Requests

Check this box to write the request messages to the OEDS request monitor table.

Archive GDS Logs

Check this box to archive GDS logs.

Note. Specify an email address to send email alert to users in case rate/restriction/price table rollover is not done on a regular basis automatically via the OAP utility.

See Also: Rate Update, AvStat Update and Regional Availability Data Rollover Parameters

Property Name

Enter the name of the property.

Email Server (SMTP)

Enter the email server information.

Sender Email Address

Enter the sender's email address.

Recipient Email Address

Enter the recipient's email address.

Request Log Insert Interval

Select the interval in minutes that the service inserts records in the oeds_request_log table and deletes records from the RequestLog.xml file.

Log Files Purge Time (required)

Specify the time of day you want the utility service to run the purging of old OEDS files.

Note: Files in the GDS TYPE A and TYPE B folders and the ArchivedLogs folders will not be purged.

Archive Interval (in hours)

Enter an interval in hours for the archiving of GDS Type A and Type B logs. A value from 1 to 10 can be entered here with 1 hour as the default value.

Memory Threshold to archive/ un-archive logs (required)

Enter the percentage of available memory to be used for  archiving or un-archiving the GDS log files. It is recommended to keep a low setting to avoid any performance impact during GDS transactions.

When you have entered all of the information, select the Next > button.
