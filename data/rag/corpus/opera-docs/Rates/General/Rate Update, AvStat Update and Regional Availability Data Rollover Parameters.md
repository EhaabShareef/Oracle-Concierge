# Rate Update, AvStat Update and Regional Availability Data Rollover Parameters

**Topic**: Rates
**Category**: General
**Source**: Rates\General\Rate Update, AvStat Update and Regional Availability Data Rollover Parameters.md
**Generated**: 2025-10-09T10:55:25.331Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Rates

---

## Documentation Content

# Rate Update, AvStat Update and Regional Availability Data Rollover Parameters

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/rate_update_avstat_update_regional_availability_data_rollover_1.htm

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
Rate Update, AvStat Update and Regional Availability Data Rollover Parameters

Refer to the following image and the table below for information on entering Rate Update, AvStat Update and Regional Availability Data Rollover parameters:

Field

Description

Rollover Time

Enter the rollover time in HH:MI:SS format according to the CRO database's time zone. This is the specific time that the Rate Update, AvStat Update, and Availability tables in the CRO database will rollover to the current business date in order to allow new records to be inserted.

Rollover Check Interval

Enter the rollover check interval in minutes. This will be the time interval for database rollover checks. For example, if the Rollover Check Interval is set to 30, the OAP-Utility service will check every 30 minutes for the rollover time.

Email Server (STMP)

Enter the Mail Server Name.

Sender Email Address

Enter the Sender Email Address.

Recipient Email Address

Enter the Recipient Email Address.

Specify an email address to send email alert to users in case rate/restriction/price table rollover is not done on a regular basis automatically via the OAP utility.

See Also: OAP Utility Service Parameters

 

When you have finished entering the rollover parameters, select the Next > button.
