# Travel Agent Source Search

**Topic**: Travel Agent
**Category**: General
**Source**: Travel Agent\General\Travel Agent_Source Search.md
**Generated**: 2025-10-09T10:55:28.304Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Travel Agent

---

## Documentation Content

# Travel Agent/Source Search

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/travel_agent_search_tasearch.htm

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
Travel Agent/Source Search

To access the Agent Search screen, select Commissions>Payment Processing>By Agent.

If a property does not have a default bank account assigned, a prompt is displayed when Commissions>Payment Processing>By Agent selected notifying the user that there is not one assigned. This message prompt is displayed to help in preventing orphan commissions when the End of Day processing is run.

This screen provides a list of agents and sources from which you can select when processing commission payments. Enter your search criteria and select the Search button to locate a specific agent or source.

Name. Enter the name or the first part of the name of the agent/source you want to locate.

IATA No. Enter all or the first part of the unique International Association of Travel Agents number if the profile you are seeking is a travel agent.

The following information is provided for each agent/source. Highlight an agent or source record and select the Profile button to display the profile for that agent or source.

Name. Name of the agent/source.

Alt. Name. If the General>Extended Byte application parameter is set to Y, multiple-byte character sets can be used to enter names in languages that require extended-byte (for example, Chinese). If the profile includes a double-byte name, it appears in this field.

IATA No. Unique International Association of Travel Agents number.

City. City portion of the agent/source address.

Comm. Code. Commission code for this agent/source.

Bank Account. Bank account associated with commission payments for the agent/source. The currency code for payments using the account is shown following the account name.

Select the Profile button to display the profile for the highlighted travel agent or source.

See Also

Commission Code
Payment Processing
