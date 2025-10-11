# ADS Connection Configuration

**Topic**: Ads Connection
**Category**: Configuration
**Source**: Ads Connection\Configuration\ADS Connection Configuration.md
**Generated**: 2025-10-09T10:55:13.866Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Ads Connection

---

## Documentation Content

# ADS Connection Configuration

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/ads_connection_config_2.htm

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
ADS Connection Configuration

Refer to the following image and the table below for information on how to configure the Opera ADS connection:

Field

Description

Max Worker Threads

Select the maximum number of worker threads that can be used. This parameter value is implicitly multiplied by the number of CPUs.

Max Io Threads

Select the maximum number of completion threads that can be used. This parameter value is implicitly multiplied by the number of CPUs.

Min Worker Threads

Select the minimum number of worker threads to determine how many worker threads can be made available immediately to service a remote request.

Max Connection

Select the maximum number of connections to define how many connections can be made to a specific IP address.

Min Free Threads

Select the minimum number of free threads to determine how many worker threads and completion port threads must be available to start a remote request or a local request.

Min Local Request Free Threads

Select the minimum number of local free threads to determine how many worker threads and completion port threads must be available to start a remote request or a local request.

When you have entered all of the information, select the Next > button.
