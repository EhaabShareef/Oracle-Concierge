# 2C Monitor Service Parameters

**Topic**: 2C Monitor
**Category**: General
**Source**: 2C Monitor\General\2C Monitor Service Parameters.md
**Generated**: 2025-10-09T10:55:13.248Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: 2C Monitor

---

## Documentation Content

# 2C Monitor Service Parameters

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/oeds_2c_monitor_service_parameters_3.htm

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
2C Monitor Service Parameters

Refer to the following image and the table below for information on entering 2C Monitor Service parameters.

Field

Description

Email Server (SMTP)

Enter the email server information.

From Email Address

Enter the email address of where the email is coming from.

Memory Threshold (% of Available Memory)

Enter the percentage of available memory to be used for un-archiving the Performance logs if the files have already been archived.  It is recommended to keep a low setting to avoid any performance impact during GDS transactions.

Performance Counter Check Interval (in mts.)

(Available when the Check Performance Counter check box is selected.) Enter a value in minutes for the performance counter check interval. The Performance Monitor will check the Performance Counter services for errors after the interval defined here. If it finds errors, an email will be sent based on the email configured in the Performance Email Configuration.

Sleep Interval (in sec)

(Available when the Check Performance Counter check box is selected.) Enter an interval in seconds for the thread sleep interval between Performance Counter checks.

Check Performance Counter

Select to enable Check Performance Counter. When selected, the Performance Counter Category screen will open after the Next button is selected. Use this screen to select the performance counters to be monitored by the OAP Monitor Service.

When you have entered all of the information, select the Next > button.

See Also
OEDS Configuration Editor Settings for an ADS
