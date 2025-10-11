# Chains List

**Topic**: Chains List
**Category**: General
**Source**: Chains List\General\Chains List.md
**Generated**: 2025-10-09T10:55:15.990Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Chains List

---

## Documentation Content

# Chains List

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/chains_list_1.htm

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
Chains List

The Chains screen allows you to search for and view chain information. From this screen, you can select options to create a new chain or edit or delete an existing chain on the list.

The Chains screen is available when the:

OPR_<version number> OPERA ORS license code is active. Select Configuration > Property > Chains Setup.
OPF_<version number> OPERA SFA license code is active. Select Configuration > Property > Chains Setup. (See SFA Chain Setup.)
Note: Depending on the user's permission group, the default chain code for the default property will be:

- When a user logs into a chain as a member of the OPERA Supervisor Group, the default chain code is CHA for the default property (access to all profiles and properties in the chain).

- When a user logs in and is not a member of the OPERA Supervisor Group, the default chain code is that of the default property.

- If the supervisor changes the chain code for the default property from CHA to another chain code (i.e. FARB01), when another supervisor logs into that chain (FARB01), the default property will still have CHA as the default chain code for that supervisor.

Search Criteria

Chain Code. Select the alpha numeric chain code from the list of values for which you have access.

Name. Enter the name of the chain.

Inactive. Select to display inactive chains.
Grid

Chain. The chain's identifying code.

Name. The name of the chain.

Description. The full descriptive of the chain.

Begin Date. The date when the chain's properties can begin to be sold.

End Date. The date when the chain is no longer available and cannot be displayed or sold.
Buttons

New. Select to create a new chain. The Chain Configuration screen appears. The newly created chain automatically becomes part of the property. The new chain will also become part of the list of values to be made available for other properties.

Edit. Highlight an existing chain and select Edit to modify the current configuration. The Chain Configuration screen appears.

See Also

Chain Setup
SFA Chain Setup
Chain Setup in ASP Mode
