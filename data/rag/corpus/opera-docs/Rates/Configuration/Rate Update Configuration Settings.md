# Rate Update Configuration Settings

**Topic**: Rates
**Category**: Configuration
**Source**: Rates\Configuration\Rate Update Configuration Settings.md
**Generated**: 2025-10-09T10:55:25.239Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Rates

---

## Documentation Content

# Rate Update Configuration Settings

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/oeds_rate_update_configuration_settings_3.htm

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
Rate Update Configuration Settings

IMPORTANT NOTE: For versions 3.0+, if you are performing a new ADS with ARI installation, and you already have another rate update service installed on a machine different than the one where ADS is being installed, you must consolidate ALL rate update services to the ADS machine.

Refer to the following image and the table below for information on entering rate update configuration settings:

Field

Description

Execution Interval (in seconds)

Select the frequency that the Rate Update Service sends rate update messages to the external system.

Rate Update Method

Select the appropriate rate update method. Your options are: PEGASUS, LANYON, EXPEDIA, EXPEDIA and PEGASUS, EXPEDIA and LANYON, MICROSADS, MICROSADS AND PEGASUS, MICROSADS AND LANYON.

For an ADS- Expedia installation with an existing rate update configuration for Pegasus, select the rate update method as EXPEDIA AND PEGASUS. This setting will activate the rate update process for Expedia ARI and the Pegasus Rate Update method to run simultaneously on the same machine.
For a MICROSADS installation with an existing rate update configuration for Pegasus, select the rate update method as MICROSADS AND PEGASUS. This setting will activate the rate update process for MICROSADS ARI and the Pegasus Rate Update method to run simultaneously on the same machine.
For an ADS- Expedia installation with an existing rate update configuration for Lanyon, select the rate update method as EXPEDIA AND LANYON. This setting will activate the rate update process for Expedia ARI and the Lanyon rate update method to run simultaneously on the same machine.
For an MICROSADS installation with an existing rate update configuration for Lanyon, select the rate update method as MICROSADS AND LANYON. This setting will activate the rate update process for MICROSADS and the Lanyon rate update method to run simultaneously on the same machine.

If you select "LANYON", "EXPEDIA and LANYON", or "MICROSADS AND LANYON" as the rate update method, the screen expands to display the Lanyon Configuration Parameters area.

Refer to the following table for information on completing the fields in this area.

Field

Description

Publisher User ID

Enter the user ID assigned to the hotel by Lanyon.

Publisher Password

Enter the password assigned to the ID above.

Destination Address

Enter the predetermined URL provided by Lanyon.

When you have finished entering all of the parameters, select the Next > button.

See Also
OEDS Configuration Editor Settings for an ADS
