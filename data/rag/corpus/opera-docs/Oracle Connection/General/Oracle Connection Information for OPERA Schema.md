# Oracle Connection Information for OPERA Schema

**Topic**: Oracle Connection
**Category**: General
**Source**: Oracle Connection\General\Oracle Connection Information for OPERA Schema.md
**Generated**: 2025-10-09T10:55:23.370Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Oracle Connection

---

## Documentation Content

# Oracle Connection Information for OPERA Schema

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/oeds_oracle_connection_information_for_opera_schema_config_settings_5.htm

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
Oracle Connection Information for OPERA Schema

Refer to the following image and the table below for information on configuring the Oracle connection information for the OPERA schema:

Field

Description

User Name

Enter the schema name that you are connecting to. Typically, this is OPERA.

Password

Enter the password of the schema you are connecting to. Typically OPERA.

Connection String

Enter the Oracle alias as defined in the TNSNAMES file. Typically OPERA.

Connection Pool

Select True to use connection pooling or False to not use it.

Check Oracle Connection

Initially, this field displays one of two buttons; either Connected or Not Connected. Select the appropriate button to connect to or disconnect from Oracle.

Max Pool Size

The maximum number of connections in a pool. The recommended value is 20, but this value can vary depending on traffic volume and other factors.

Note: If this is for an ADS installation and the number of threads used for the Expedia AVH service (set up on the ADS Configuration screen of the OEDS Configuration Editor), the maximum number of connections in a pool must be increased to 50.

Connection Lifetime (in Minutes, 5 is recommended)

Select the database connection lifetime in minutes. The old connection pool will be cleared and new connections will be made every few minutes based on the frequency selected here.

Note: This value can be set to 0.

Clear Connection Pool

(Only for OAP Availability Service) Select YES to clear connection pool based on the Connection Lifetime that is set.

When you have entered all of the information, select the Next > button. The wizard attempts to connect to the Oracle database.

See Also
OEDS Configuration Editor Settings for an ADS
