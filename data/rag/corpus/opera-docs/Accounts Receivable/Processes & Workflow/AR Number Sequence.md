# AR Number Sequence

**Topic**: Accounts Receivable
**Category**: Processes & Workflow
**Source**: Accounts Receivable\Processes & Workflow\AR Number Sequence.md
**Generated**: 2025-10-09T10:55:13.606Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Accounts Receivable

---

## Documentation Content

# AR Number Sequence

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/ar_number_sequence.htm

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
AR Number Sequence

When the CASHIERING > AUTOMATICALLY ASSIGN AR NUMBER application parameter is set to Y, selecting the Configuration > Cashiering > AR Number Sequence > Sequence menu option allows a property to define a range of AR Numbers to assign to new AR accounts when the CASHIERING > ACCOUNTS RECEIVABLES application parameter is set to Y or N.
AR Number Sequence Screen

Property. Available when the OPP_MHOT Multi-Property add-on license is active. Select the down arrow to choose a property from the list. Only those properties to which the logged-in user has property access and permissions appear.

Start Value. Enter the starting value that will be assigned to the next AR Account that is created. This value can be updated at any time and once the OK button is selected, this value will be assigned to the next AR Account that is created. This value must be 1 or greater.

End Value. Enter the last value that can be assigned to an AR Account. When this value is reached, a message prompt appears stating that all available values from the AR Number Sequence have been used and that no new AR Accounts can be created for the property. AR Accounts can only be created if the value entered in this field is increased or if any existing AR Accounts that are no longer used are deleted. These AR Account Numbers can be re-used. This value cannot be greater than 9999999.

Inactive. Select to inactivate the AR Number Sequence functionality. Inactivating this means that AR Accounts will no longer use this sequence for assigning AR Account Numbers to the AR Accounts and will use the current functionality in OPERA to assign the account numbers. See AR Account Search Screen for details.
Buttons

OK. Select to implement the AR Number Sequence when AR Accounts are created. In a multi-property environment, you are prompted to copy this AR Number sequence to other properties.

See Also

AR Number Sequence Exclusion List
AR Account Search Screen
