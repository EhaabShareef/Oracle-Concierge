# Travel Agent Profiles Configuration Codes

**Topic**: Travel Agent
**Category**: Configuration
**Source**: Travel Agent\Configuration\Travel Agent Profiles Configuration Codes.md
**Generated**: 2025-10-09T10:55:28.260Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Travel Agent

---

## Documentation Content

# Travel Agent Profiles Configuration Codes

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/travel_agent_profiles_default_values.htm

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
Travel Agent Profiles Configuration Codes

Automatic default values for Travel Agent Profiles (TAP) can be created in ORS and sent to PMS with the Travel Agent profile. Access the TAP Configuration Codes functionality through Setup>Configuration>Profile>External IFC>TAP Configuration Codes>New/Edit. The TAP values appear on the property level with every new and modified Travel Agent Profile. In ORS, these values will not be inserted in the Travel Agent profile. If a client does not want the defaults to be used, they must delete the values from the TAP Configuration Codes screen.

The only time a Travel Agent profile supersedes the default TAP values is when the Travel Agent profile has a specific Bank Account and Commission set up in the Stats. & Info tab on the Profile screen (Profiles>Profiles>New or Edit>Stats & Info).

The system checks for TAP values for Property and Country, and no duplicates are allowed. Priority and restrictions are set as follows (from the lowest/general to the highest/specific):
Commission and Currency.
Country, Commission and Currency.
Property, Commission and Currency.
Property, Country, Commission and Currency.Search Criteria

Property. The property code of the property's commission you want to view.

Country. The country code of the property and country's commission you want to view.

Commission. The commission amount to be viewed.

Currency. The currency code you want to view.

Show Inactive. Select this check box to display inactive commissions.
Grid

Property. The property code portion of the TAP configuration code.

Country. The country code portion of the TAP configuration code.

Commission. The commission code portion of the TAP configuration code.

Currency. The currency code portion of the TAP configuration code.
Creating and Editing TAP Configuration Codes

When the New or Edit button is selected, the TAP Configuration Codes - New or Edit screen appears. Here you can either create a new TAP configuration code or edit an existing one. You can enter from less restrictive to most restrictive:

Commission and Currency.
Country, Commission and Currency.
Property, Commission and Currency.
Property, Country, Commission and Currency.
Select the Inactive check box when you want to make the TAP configuration code inactive. When it is inactive, users can enter commission codes in the Stats. & Info tab on the Profile screen.
