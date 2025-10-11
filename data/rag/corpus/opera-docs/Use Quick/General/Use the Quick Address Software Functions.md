# Use the Quick Address Software Functions

**Topic**: Use Quick
**Category**: General
**Source**: Use Quick\General\Use the Quick Address Software Functions.md
**Generated**: 2025-10-09T10:55:28.590Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Use Quick

---

## Documentation Content

# Use the Quick Address Software Functions

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/use_the_quick_address_software_functions_2.htm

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
Use the Quick Address Software Functions

The Quick Address finder is activated when the Country field is filled with a code configured within OPERA.

When the user tabs from the Postal Cd. field, the Quick Address program checks for the corresponding address in the data file and (if the address is found to be accurate) fills the corresponding address fields in the Profile screen. If the search returns several results, it is possible to search within the returned addresses to further narrow down the choices. Highlight your choice and select the OK button.

When an address cannot be located in the database, or if none of the possible matches is correct, you can override QAS and enter the address manually. Select the Address not in list - Create new address manually check box and reply Yes  when prompted to override QAS. Enter the new address on the profile.

Quick Tip: One English postal code typically relates to 15 houses within the same street. In rare cases (only 4%) where one postal code relates to more than one street, the program will take the first address found. Oracle recommends that users always reconfirm the address with the respective client and, if necessary, manually correct the address. With existing profiles or filled address fields, the address finder is activated only if the Postal Code changes.

Note: Regardless of whether the Quick Address Software is called from a main profile screen (Individual, Contact, Account, etc.) or from any of the subsequent Profile Address screens, when the Country field has been populated with the country codes AU (Australia) or NZ (New Zealand) address searching is always invoked from the Address1 field. All others will require the Country field be populated with a country code configured for the Quick Address Software, and a whole or partial postal code in the Postal Code field.

See Also

Install the Quick Address Software
Configure OPERA for Quick Address Software
Test Quick Address Software for Address Searching
